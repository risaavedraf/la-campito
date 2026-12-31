// @ts-check

import { menu } from './data/menu.js';
import { normalizeText } from './utils/format.js';
import { validateMenu } from './utils/validate.js';
import { createHeader } from './ui/header.js';
import { createSearch } from './ui/search.js';
import { createCategoryNav, setActiveCategory } from './ui/categories.js';
import { createDishCard } from './ui/dishCard.js';
import { createFooter } from './ui/footer.js';

/** Platillos que se muestran en la primera carga y en cada «Cargar más». */
const PAGE_SIZE = 12;

/**
 * Muestra un aviso legible en la página si los datos de la carta tienen problemas.
 * @param {HTMLElement} host
 * @param {string[]} errors
 * @returns {void}
 */
function showWarning(host, errors) {
  const warning = document.createElement('div');
  warning.className = 'menu-warning';
  warning.setAttribute('role', 'alert');
  warning.textContent = `Hay ${errors.length} aviso(s) en los datos del menú. Revisa src/data/menu.js.`;
  host.prepend(warning);
}

/** Ensambla la página y conecta los filtros y la carga gradual del menú.
 * @returns {void}
 */
function init() {
  const app = document.getElementById('app');
  if (!app) {
    console.error('[Menú] No se encontró #app en index.html.');
    return;
  }

  const errors = validateMenu(menu);
  if (errors.length > 0) {
    console.error('[Menú] Se detectaron errores en src/data/menu.js:', errors);
  }

  const container = document.createElement('div');
  container.className = 'container';
  app.replaceChildren(container);

  // Si faltan secciones estructurales, mostramos el aviso sin intentar renderizar.
  if (
    !menu ||
    !menu.restaurant ||
    !Array.isArray(menu.categories) ||
    !Array.isArray(menu.dishes) ||
    !menu.allergenLegend
  ) {
    showWarning(
      container,
      errors.length > 0 ? errors : ['Faltan secciones obligatorias en src/data/menu.js.'],
    );
    return;
  }

  document.title = menu.restaurant.name ? `${menu.restaurant.name} · Menú` : 'Menú';

  /** @type {string} */
  let activeCategory = 'all';
  /** @type {string} */
  let query = '';
  /** @type {number} */
  let visibleLimit = PAGE_SIZE;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Índice de búsqueda precalculado por palabras: evita normalizar en cada pulsación
  // y hace que «pino» no coincida con «champiñón». Incluye la categoría para que
  // buscar «sushi» o «colaciones» muestre todos los platillos de esa sección.
  const categoryLabels = new Map(menu.categories.map((category) => [category.id, category.label]));
  /** @type {Array<{ dish: import('./types.js').Dish, words: string[] }>} */
  const searchable = menu.dishes.map((dish) => ({
    dish,
    words: normalizeText(
      `${dish.name} ${dish.description} ${categoryLabels.get(dish.category) ?? ''} ${(dish.tags ?? []).join(' ')}`,
    )
      .split(/[^a-z0-9]+/)
      .filter(Boolean),
  }));

  const header = createHeader(menu.restaurant);
  const search = createSearch((value) => {
    query = value;
    visibleLimit = PAGE_SIZE;
    render();
  });
  const categoryNav = createCategoryNav(menu.categories, (categoryId) => {
    activeCategory = categoryId;
    visibleLimit = PAGE_SIZE;
    render();
    revealResults();
    centerActiveCategory(categoryId);
  });

  // Anuncio conciso para lectores de pantalla (sin leer todas las tarjetas).
  const status = document.createElement('p');
  status.className = 'sr-only';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');

  const menuList = document.createElement('section');
  menuList.id = 'menu-list';
  menuList.className = 'menu-list';
  menuList.setAttribute('aria-label', 'Platillos del menú');

  // Controles de carga gradual: se muestran solo si quedan platillos por revelar.
  const pagination = document.createElement('div');
  pagination.className = 'menu-pagination';
  pagination.hidden = true;

  const paginationCount = document.createElement('p');
  paginationCount.className = 'menu-pagination__count';

  const paginationActions = document.createElement('div');
  paginationActions.className = 'menu-pagination__actions';

  const loadMoreButton = document.createElement('button');
  loadMoreButton.type = 'button';
  loadMoreButton.className = 'pagination-btn pagination-btn--primary';
  loadMoreButton.textContent = 'Cargar más';

  const showAllButton = document.createElement('button');
  showAllButton.type = 'button';
  showAllButton.className = 'pagination-btn pagination-btn--secondary';
  showAllButton.textContent = 'Mostrar todo';

  paginationActions.append(loadMoreButton, showAllButton);
  pagination.append(paginationCount, paginationActions);

  loadMoreButton.addEventListener('click', () => {
    visibleLimit += PAGE_SIZE;
    render();
  });

  showAllButton.addEventListener('click', () => {
    visibleLimit = Number.POSITIVE_INFINITY;
    render();
  });

  container.append(search, categoryNav, status, menuList, pagination);
  app.insertBefore(header, container);
  app.append(createFooter(menu));

  if (errors.length > 0) {
    showWarning(container, errors);
  }

  /** @returns {void} */
  function render() {
    const queryTokens = normalizeText(query)
      .split(/[^a-z0-9]+/)
      .filter(Boolean);

    const visible = searchable.filter(({ dish, words }) => {
      const matchesCategory = activeCategory === 'all' || dish.category === activeCategory;
      const matchesQuery =
        queryTokens.length === 0 ||
        queryTokens.every((token) => words.some((word) => word.startsWith(token)));
      return matchesCategory && matchesQuery;
    });

    setActiveCategory(categoryNav, activeCategory);

    const total = visible.length;
    const shownCount = Math.min(total, visibleLimit);
    const shown = visible.slice(0, shownCount);
    status.textContent =
      shownCount < total
        ? `Mostrando ${shownCount} de ${total} platillos`
        : `${total} platillo${total === 1 ? '' : 's'}`;

    menuList.replaceChildren();

    if (total === 0) {
      pagination.hidden = true;
      const empty = document.createElement('p');
      empty.className = 'empty-state';
      const message = document.createElement('span');
      message.textContent = 'Sin resultados';
      const reset = document.createElement('button');
      reset.type = 'button';
      reset.className = 'empty-state__action';
      reset.textContent = 'Ver todos';
      reset.addEventListener('click', () => {
        activeCategory = 'all';
        query = '';
        visibleLimit = PAGE_SIZE;
        const input = search.querySelector('input');
        if (input) {
          input.value = '';
        }
        render();
        centerActiveCategory('all');
      });
      empty.append(message, reset);
      menuList.append(empty);
      return;
    }

    const activeCategoryData = menu.categories.find((category) => category.id === activeCategory);
    if (activeCategoryData?.note) {
      const note = document.createElement('p');
      note.className = 'category-note';
      note.textContent = activeCategoryData.note;
      menuList.append(note);
    }

    const fragment = document.createDocumentFragment();
    for (const { dish } of shown) {
      fragment.append(createDishCard(dish, menu));
    }
    menuList.append(fragment);

    const remaining = total - shownCount;
    if (remaining > 0) {
      pagination.hidden = false;
      paginationCount.textContent = `Mostrando ${shownCount} de ${total} platillos`;
    } else {
      pagination.hidden = true;
    }
  }

  /** Evita que los resultados queden bajo la barra fija al cambiar de categoría.
   * @returns {void}
   */
  function revealResults() {
    const navHeight = categoryNav.getBoundingClientRect().height;
    if (menuList.getBoundingClientRect().top < navHeight) {
      menuList.scrollIntoView({ block: 'start' });
    }
  }

  /** Mantiene visible el botón activo en el carrusel horizontal de categorías.
   * @param {string} categoryId
   * @returns {void}
   */
  function centerActiveCategory(categoryId) {
    const buttons = categoryNav.querySelectorAll('.category-btn');
    const activeBtn = [...buttons].find(
      (button) => button.getAttribute('data-category') === categoryId,
    );
    if (!(activeBtn instanceof HTMLElement)) return;

    categoryNav.scrollTo({
      left: activeBtn.offsetLeft - categoryNav.clientWidth / 2 + activeBtn.clientWidth / 2,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  }

  render();
}

init();

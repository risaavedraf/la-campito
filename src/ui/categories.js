// @ts-check

/**
 * Crea la navegación de categorías con el botón «Todos» al inicio.
 * @param {import('../types.js').Category[]} categories
 * @param {(categoryId: string) => void} onChange
 * @returns {HTMLElement}
 */
export function createCategoryNav(categories, onChange) {
  const nav = document.createElement('nav');
  nav.className = 'category-nav';
  nav.setAttribute('aria-label', 'Categorías');

  /** @type {Array<{ id: string, label: string }>} */
  const items = [{ id: 'all', label: 'Todos' }, ...categories];

  for (const item of items) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'category-btn';
    button.dataset.category = item.id;
    button.setAttribute('aria-pressed', item.id === 'all' ? 'true' : 'false');
    button.textContent = item.label;
    button.addEventListener('click', () => {
      setActiveCategory(nav, item.id);
      onChange(item.id);
    });
    nav.append(button);
  }

  return nav;
}

/**
 * Marca como activo el botón de la categoría indicada dentro del nav.
 * @param {HTMLElement} nav
 * @param {string} categoryId
 * @returns {void}
 */
export function setActiveCategory(nav, categoryId) {
  const buttons = nav.querySelectorAll('.category-btn');
  for (const button of buttons) {
    const isActive = button.getAttribute('data-category') === categoryId;
    button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
  }
}

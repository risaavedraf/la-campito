// @ts-check

/**
 * Crea la cabecera del restaurante con nombre, eslogan y datos de contacto.
 * @param {import('../types.js').RestaurantInfo} restaurant
 * @returns {HTMLElement}
 */
export function createHeader(restaurant) {
  const header = document.createElement('header');
  header.className = 'site-header';

  const container = document.createElement('div');
  container.className = 'container';

  const name = document.createElement('h1');
  name.className = 'site-header__name';
  name.textContent = restaurant.name;

  const tagline = document.createElement('p');
  tagline.className = 'site-header__tagline';
  tagline.textContent = restaurant.tagline;

  // Insignia del local (recorte webp con fondo transparente, 560 × 560 px).
  // Se carga de inmediato por estar above the fold y reserva su proporción 1:1.
  const logo = document.createElement('img');
  logo.className = 'site-header__logo';
  logo.src = './assets/logo-la-campito.webp';
  logo.alt = 'Logo de La Campito';
  logo.width = 560;
  logo.height = 560;
  logo.decoding = 'async';
  logo.loading = 'eager';
  logo.setAttribute('fetchpriority', 'high');

  container.append(name, tagline, logo);

  /** @type {Array<[string | undefined, string]>} */
  const contactItems = [
    [restaurant.hours, 'Horario: '],
    [restaurant.address, 'Dirección: '],
    [restaurant.phone, 'Teléfono: '],
  ];

  const meta = document.createElement('div');
  meta.className = 'site-header__meta';

  for (const [value, prefix] of contactItems) {
    if (!value) continue;
    const item = document.createElement('span');
    item.className = 'site-header__meta-item';
    item.textContent = prefix + value;
    meta.append(item);
  }

  if (meta.childElementCount > 0) {
    container.append(meta);
  }

  header.append(container);
  return header;
}

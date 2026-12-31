// @ts-check
import { formatPrice } from '../utils/format.js';

/**
 * Crea la tarjeta de un platillo a partir del menú completo.
 * @param {import('../types.js').Dish} dish
 * @param {import('../types.js').MenuData} data
 * @returns {HTMLElement}
 */
export function createDishCard(dish, data) {
  const card = document.createElement('article');
  card.className = 'dish-card';
  if (dish.available === false) {
    card.classList.add('dish-card--unavailable');
  }

  if (dish.image) {
    const image = document.createElement('img');
    image.className = 'dish-card__image';
    image.src = dish.image;
    image.alt = dish.name;
    image.loading = 'lazy';
    card.append(image);
  }

  // La insignia se reserva para la excepción real (agotado); «Destacado» va en el texto.
  if (dish.available === false) {
    const badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = 'Agotado';
    card.append(badge);
  }

  const head = document.createElement('div');
  head.className = 'dish-card__head';

  const title = document.createElement('h3');
  title.className = 'dish-card__title';
  title.textContent = dish.name;

  const price = document.createElement('span');
  price.className = 'dish-card__price';
  price.textContent = formatPrice(
    dish.price,
    data.restaurant.locale,
    data.restaurant.currency,
  );

  head.append(title, price);
  card.append(head);

  if (dish.description) {
    const desc = document.createElement('p');
    desc.className = 'dish-card__desc';
    desc.textContent = dish.description;
    card.append(desc);
  }

  if (dish.featured || (dish.tags && dish.tags.length > 0)) {
    const meta = document.createElement('p');
    meta.className = 'dish-card__meta';
    if (dish.featured) {
      const featured = document.createElement('span');
      featured.className = 'dish-card__featured';
      featured.textContent = 'Destacado';
      meta.append(featured);
    }
    if (dish.tags && dish.tags.length > 0) {
      if (meta.childElementCount > 0) meta.append(' · ');
      meta.append(dish.tags.join(' · '));
    }
    card.append(meta);
  }

  if (dish.allergens && dish.allergens.length > 0) {
    const allergens = document.createElement('p');
    allergens.className = 'dish-card__allergens';
    allergens.textContent = `Alérgenos: ${dish.allergens
      .map((allergenId) => data.allergenLegend[allergenId] ?? allergenId)
      .join(', ')}`;
    card.append(allergens);
  }

  return card;
}

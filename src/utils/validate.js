// @ts-check

/**
 * Comprueba que un valor sea un texto con contenido (no solo espacios).
 *
 * @param {unknown} value - Valor a revisar.
 * @returns {boolean} true si es un texto no vacío.
 */
function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

/**
 * Comprueba que un valor sea un objeto (no null ni array).
 *
 * @param {unknown} value - Valor a revisar.
 * @returns {boolean} true si es un objeto plano.
 */
function isRecord(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

/**
 * Valida los datos de la carta y devuelve los errores encontrados en español.
 * Un array vacío significa que el menú es válido; nunca lanza excepciones.
 *
 * @param {import('../types.js').MenuData} data - Datos cargados desde src/data/menu.js.
 * @returns {string[]} Mensajes de error descriptivos para mostrar en consola.
 */
export function validateMenu(data) {
  /** @type {string[]} */
  const errors = [];

  if (!isRecord(data)) {
    return ['Los datos del menú deben ser un objeto válido.'];
  }

  // 1. Datos obligatorios del restaurante.
  if (!isRecord(data.restaurant)) {
    errors.push('Falta la sección "restaurant" con los datos del restaurante.');
  } else {
    if (!isNonEmptyString(data.restaurant.name)) {
      errors.push('Falta restaurant.name (nombre del restaurante) o está vacío.');
    }
    if (!isNonEmptyString(data.restaurant.tagline)) {
      errors.push('Falta restaurant.tagline (eslogan) o está vacío.');
    }
    if (!isNonEmptyString(data.restaurant.currency)) {
      errors.push('Falta restaurant.currency (moneda, por ejemplo "MXN") o está vacío.');
    }
    if (!isNonEmptyString(data.restaurant.locale)) {
      errors.push('Falta restaurant.locale (idioma/región, por ejemplo "es-MX") o está vacío.');
    }
  }

  // 2. Categorías: al menos una, con id y label no vacíos y sin duplicados.
  /** @type {Set<string>} */
  const categoryIds = new Set();
  if (!Array.isArray(data.categories) || data.categories.length === 0) {
    errors.push('"categories" debe ser un array con al menos una categoría.');
  } else {
    for (const [index, category] of data.categories.entries()) {
      const where = `categories[${index}]`;
      if (!isRecord(category)) {
        errors.push(`${where} debe ser un objeto con "id" y "label".`);
        continue;
      }
      if (!isNonEmptyString(category.id)) {
        errors.push(`${where}.id debe ser un texto no vacío.`);
      } else {
        const id = category.id.trim();
        if (categoryIds.has(id)) {
          errors.push(`ID de categoría duplicado: "${id}".`);
        }
        categoryIds.add(id);
      }
      if (!isNonEmptyString(category.label)) {
        errors.push(`${where}.label debe ser un texto no vacío.`);
      }
      if (category.note !== undefined && typeof category.note !== 'string') {
        errors.push(`${where}.note debe ser un texto.`);
      }
    }
  }

  // 3. Leyenda de alérgenos: sirve para comprobar los alérgenos de cada platillo.
  /** @type {Record<string, unknown>} */
  const legend = isRecord(data.allergenLegend) ? data.allergenLegend : {};
  if (!isRecord(data.allergenLegend)) {
    errors.push('Falta "allergenLegend" o no es un objeto de claves -> texto legible.');
  }

  // 4. Platillos: campos obligatorios, precio válido, categoría existente e ids únicos.
  /** @type {Set<string>} */
  const dishIds = new Set();
  if (!Array.isArray(data.dishes) || data.dishes.length === 0) {
    errors.push('"dishes" debe ser un array con al menos un platillo.');
  } else {
    for (const [index, dish] of data.dishes.entries()) {
      const where = `dishes[${index}]`;
      if (!isRecord(dish)) {
        errors.push(`${where} debe ser un objeto de platillo.`);
        continue;
      }

      const label = isNonEmptyString(dish.name) ? `"${dish.name.trim()}"` : where;

      if (!isNonEmptyString(dish.id)) {
        errors.push(`${where}.id debe ser un texto no vacío.`);
      } else {
        const id = dish.id.trim();
        if (dishIds.has(id)) {
          errors.push(`ID de platillo duplicado: "${id}".`);
        }
        dishIds.add(id);
      }

      if (!isNonEmptyString(dish.name)) {
        errors.push(`${where}.name (nombre del platillo) debe ser un texto no vacío.`);
      }
      if (!isNonEmptyString(dish.description)) {
        errors.push(`La descripción de ${label} (${where}.description) está vacía.`);
      }
      if (typeof dish.price !== 'number' || !Number.isFinite(dish.price) || dish.price < 0) {
        errors.push(`El precio de ${label} (${where}.price) debe ser un número finito >= 0.`);
      }
      if (!isNonEmptyString(dish.category)) {
        errors.push(`Falta la categoría de ${label} (${where}.category).`);
      } else {
        const categoryId = dish.category.trim();
        if (!categoryIds.has(categoryId)) {
          errors.push(`La categoría "${categoryId}" de ${label} no existe en "categories".`);
        }
      }

      if (dish.allergens !== undefined) {
        if (!Array.isArray(dish.allergens)) {
          errors.push(`Los alérgenos de ${label} (${where}.allergens) deben ser un array.`);
        } else {
          for (const allergen of dish.allergens) {
            if (typeof allergen !== 'string' || !Object.prototype.hasOwnProperty.call(legend, allergen)) {
              errors.push(`El alérgeno "${String(allergen)}" de ${label} no está en "allergenLegend".`);
            }
          }
        }
      }

      if (dish.tags !== undefined) {
        if (!Array.isArray(dish.tags)) {
          errors.push(`Las etiquetas de ${label} (${where}.tags) deben ser un array.`);
        }
      }
    }
  }

  return errors;
}

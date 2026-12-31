// @ts-check

/**
 * Crea el pie de página con la leyenda de alérgenos y nota informativa.
 * @param {import('../types.js').MenuData} data
 * @returns {HTMLElement}
 */
export function createFooter(data) {
  const footer = document.createElement('footer');
  footer.className = 'site-footer';

  const container = document.createElement('div');
  container.className = 'container';

  const legend = document.createElement('section');
  legend.className = 'allergen-legend';

  const title = document.createElement('h2');
  title.className = 'allergen-legend__title';
  title.textContent = 'Alérgenos';
  legend.append(title);

  const entries = Object.entries(data.allergenLegend);
  if (entries.length > 0) {
    /** @type {HTMLUListElement} */
    const list = document.createElement('ul');
    list.className = 'allergen-legend__list';
    for (const [id, label] of entries) {
      const item = document.createElement('li');
      item.className = 'allergen-legend__item';
      item.dataset.allergen = id;
      item.textContent = label;
      list.append(item);
    }
    legend.append(list);
  } else {
    const allergenNote = document.createElement('p');
    allergenNote.className = 'allergen-legend__note';
    allergenNote.textContent =
      'Si tienes alguna alergia o intolerancia alimentaria, consulta al personal del local antes de pedir.';
    legend.append(allergenNote);
  }

  const note = document.createElement('p');
  note.className = 'site-footer__note';
  note.textContent =
    `Precios expresados en ${data.restaurant.currency}. ` +
    'Si tienes dudas sobre ingredientes, alérgenos o disponibilidad, consulta al personal del local.';

  container.append(legend, note);
  footer.append(container);
  return footer;
}

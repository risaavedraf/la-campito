// @ts-check

/** @type {Map<string, Intl.NumberFormat | null>} */
const formatterCache = new Map();

/**
 * Formatea un precio usando el idioma y la moneda del restaurante.
 * Reutiliza el formateador de Intl para no recrearlo en cada platillo ni en cada filtro.
 * Si el idioma o la moneda no son válidos para el navegador, devuelve un texto de respaldo.
 *
 * @param {number} amount - Precio numérico del platillo.
 * @param {string} locale - Idioma y región, por ejemplo 'es-MX'.
 * @param {string} currency - Código de moneda, por ejemplo 'MXN'.
 * @returns {string} Precio listo para mostrar al cliente.
 */
export function formatPrice(amount, locale, currency) {
  const amountText = Number.isFinite(amount) ? amount.toFixed(2) : '0.00';
  const currencyLabel = typeof currency === 'string' ? currency.trim() : '';
  const fallback = currencyLabel ? `${currencyLabel} ${amountText}` : amountText;

  // Evitamos pasar valores no numéricos o una moneda vacía a Intl.
  if (!Number.isFinite(amount) || !currencyLabel) {
    return fallback;
  }

  const key = `${locale}|${currencyLabel}`;
  if (!formatterCache.has(key)) {
    try {
      formatterCache.set(key, new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: currencyLabel,
      }));
    } catch {
      formatterCache.set(key, null);
    }
  }

  const formatter = formatterCache.get(key);
  return formatter ? formatter.format(amount) : fallback;
}

/**
 * Normaliza un texto para buscar sin distinguir mayúsculas ni acentos.
 *
 * @param {string} text - Texto a normalizar (nombre o descripción de un platillo).
 * @returns {string} Texto en minúsculas y sin diacríticos.
 */
export function normalizeText(text) {
  return (typeof text === 'string' ? text : '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

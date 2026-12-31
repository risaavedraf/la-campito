// @ts-check

/**
 * Crea el buscador de platillos y notifica cada cambio de texto.
 * @param {(query: string) => void} onChange
 * @returns {HTMLElement}
 */
export function createSearch(onChange) {
  const box = document.createElement('div');
  box.className = 'search-box';

  const icon = document.createElement('span');
  icon.className = 'search-box__icon';
  icon.setAttribute('aria-hidden', 'true');

  const input = document.createElement('input');
  input.type = 'search';
  input.className = 'search-box__input';
  input.setAttribute('aria-label', 'Buscar platillos');
  input.setAttribute('enterkeyhint', 'search');
  input.placeholder = 'Buscar';
  input.autocomplete = 'off';
  input.spellcheck = false;
  input.addEventListener('input', () => {
    onChange(input.value);
  });

  box.append(icon, input);
  return box;
}

# Plan: Menú digital de restaurante accesible por QR (Cloudflare Pages)

> ## Estado vigente — actualización 29-12-2026 (insignia, dirección y carta)
>
> **Resumen ejecutivo.** Esta sección describe el estado actual y prevalece sobre el historial de las secciones siguientes cuando haya contradicciones. Las secciones §4.8, §4.9, §10 y §11 se conservan como **registro histórico** de la versión anterior («membrete de carta impresa»); §12 recoge el estado vigente al cierre de la actualización del 28-12-2026, §13 la actualización del 29-12-2026 (insignia del local y dirección) y §14 la actualización del 29-12-2026 (bebida con sabor, colación de pollo asado y sabores de completos/AS).
>
> - **Carta (La Campito, Arturo Pratt 74, El Tabo):** **10 categorías** y **109 platillos** en `src/data/menu.js`: promociones 8, colaciones 5, hamburguesas 11, churrascos 8, sándwiches 9, completos 11, empanadas 18, papas y picoteo 24, sushi 3 y bebidas 12. **3 destacados** (`4 hamburguesas`, `La Campito`, `Chorrillana grande`), **0 agotados**, `allergenLegend: {}` y `validateMenu(menu) === []`.
> - **Cambios de contenido (vigentes):** nueva categoría **Colaciones** (**Pollo asado**, Bistec, Pescado frito, Chuletas y Mechada con papas fritas, todas a $6.900) con nota de categoría visible al filtrar (`note`: «Todas las colaciones incluyen arroz, papas fritas y ensalada.»); «Piño» → «Pino» y «Piño merkén» → «Pino merkén»; **pollo cocido desmenuzado** solo en sándwiches (`sandwich-pollo-cocido-desmenuzado`) y **pollo asado** en la colación (`colacion-pollo-asado`); promoción «6 completos o italianos» → «5 completos o italianos» ($11.000); completos separados por variedad (champiñón, choclo, hot dog, italiano, papa frita y clásico a $2.800; Dinámico $3.000) y AS separados por variedad (italiano, chacarero, queso y brasileño a $4.200, con carne, pollo o mechada a elección); descripciones de sabor unificadas entre churrascos, sándwiches, completos y AS (italiano: palta, tomate y mayo; Barros Luco/queso: queso derretido; chacarero: tomate, poroto verde, mayo y ají opcional; brasileño: palta y queso derretido; Dinámico: palta, tomate, mayo, chucrut y salsa americana); bebida de $1.700 corregida de «Agua con gas» a **Agua con sabor** (`agua-con-sabor`); «Hand roll» → categoría **Sushi** (`id: 'sushi'`) con Hand roll $4.000, Sushi burger $5.000 y Salsa extra $500 como ítem aparte; eliminada la promo inexistente «Hand roll + 3 salsas + bebida». Detalle en §14.
> - **Tipo `Category`:** ahora `{ id, label, icon?, note? }`. `note` es una nota informativa opcional que `src/main.js` pinta como `<p class="category-note">` antes de las tarjetas cuando la categoría está activa y tiene resultados (no en «Todos»).
> - **Carga gradual:** `src/main.js` usa `PAGE_SIZE = 12`: 12 platillos al entrar, «Cargar más» suma 12 y «Mostrar todo» revela todos los resultados del filtro o búsqueda actual. Los controles (`.menu-pagination`, dentro de una tarjeta) se ocultan si no quedan platillos por revelar; al cambiar de categoría, buscar o pulsar «Ver todos» se vuelve a 12. El contador `role="status"` anuncia «Mostrando X de Y platillos» cuando faltan platillos. El buscador (`src/ui/search.js`) añade una lupa decorativa `.search-box__icon`.
> - **Dirección visual (rediseño aplicado; insignia del local desde el 29-12-2026):** más cálida y colorida, inspirada en una captura de referencia: cabecera *full-bleed* con degradado rojo→naranja presidida por la insignia circular del local `assets/logo-la-campito.webp` (sin fotos de stock ni imágenes generadas; el resto de ilustraciones son vectoriales propias: `assets/header-doodles.svg` y la lupa `assets/icon-search.svg`; `assets/header-food.svg` ya no se usa y se conserva), fondo crema, buscador blanco redondeado con lupa, categorías en píldoras (activa roja con texto blanco), tarjetas blancas redondeadas con título oscuro en negrita y precio rojo, nota de categoría destacada, paginación en tarjeta, pie oscuro cálido y favicon renovado. Se mantiene sin fuentes externas ni dependencias, mobile-first, una columna de 680 px, accesible AA y sin scroll horizontal. `styles/tokens.css` es la fuente de verdad de colores, degradados y tipografía.
> - **Insignia y dirección (29-12-2026):** la foto `Menus/Primera Vista/WhatsApp Image 2026-12-28 at 20.52.07.jpeg` (1287 × 1222 px, no se modifica) se evaluó y se integró como logo de la cabecera en `assets/logo-la-campito.webp` (560 × 560 px, fondo transparente, silueta recortada y anillo inferior completado). `src/ui/header.js` crea la `<img class="site-header__logo">` (alt «Logo de La Campito», `width`/`height` 560, `decoding="async"`, `loading="eager"`, `fetchpriority="high"`) y `index.html` la precarga y añade `assets/apple-touch-icon.png` (180 × 180 px). La dirección oficial pasa a **«Arturo Pratt 74, El Tabo»** en `src/data/menu.js` e `index.html` (grafía «Pratt» tal como aparece en la insignia). Detalle y verificación en §13.
> - **Arquitectura sin dependencias:** HTML, CSS y JS puro con ES Modules, `// @ts-check` + JSDoc, `jsconfig.json` estricto, `validateMenu()` en runtime, rutas relativas y sin build: la carpeta se arrastra tal cual a Cloudflare Pages (*Direct Upload*).
> - **Despliegue y QR sin cambios:** misma URL `https://<proyecto>.pages.dev` y mismos `qr/README.md`, `qr/imprimir.html` y `qr/menu-qr.svg`; no hay que regenerar ni reimprimir los QR por esta actualización.

## 1. Objetivo y alcance

Construir una **carta digital de solo consulta**, pensada para abrirse escaneando un código QR desde el celular en las mesas del restaurante, y publicarla en **Cloudflare Pages (plan gratuito)** mediante *Direct Upload* (arrastrar carpeta).

**Alcance de la versión 1**
- Consulta de platillos por categoría, con descripción, precio, alérgenos, etiquetas y estado de disponibilidad.
- Buscador ligero y navegación de categorías fija.
- Diseño mobile-first, rápido y accesible.
- Documentación y artefacto imprimible del QR.
- Estructura modular y tipada para escalar después (WhatsApp, carrito, bilingüe, edición externa) sin rehacer la interfaz.

**Fuera de alcance en v1**: pedidos, pagos, autenticación, backend, base de datos, frameworks.

---

## 2. Restricciones y decisiones técnicas

| Decisión | Detalle | Motivo |
|---|---|---|
| Cero instalaciones | Sin `package.json`, `node_modules`, Vite, ni npm | El PC es prestado; solo está instalado OpenCode |
| JS estático + ES Modules | `<script type="module" src="./src/main.js">` | Soporte nativo en navegadores modernos, sin compilación |
| Seguridad de tipos | `// @ts-check` + JSDoc (`@typedef`, `@param`, `@returns`, `@type`) + `jsconfig.json` con `checkJs` y `strict` | El verificador de TS ya viene integrado en el editor; da autocompletado y errores sin instalar nada |
| Validación en runtime | `src/utils/validate.js` | Si el editor no está disponible o se edita la carta a mano, los errores de datos se reportan en consola en vez de romper la página en silencio |
| Datos separados de UI | `src/data/menu.js` es el único archivo a editar para cambiar la carta | Escalabilidad y facilidad de mantenimiento |
| Sin `innerHTML` con datos | Construcción de DOM con `createElement` + `textContent` | Evita XSS y problemas con caracteres especiales en descripciones |
| Rutas relativas | `./styles/...`, `./src/...`, `./assets/...` | Funciona igual en local y en la raíz de Cloudflare Pages |
| Sin build step | La carpeta del proyecto se arrastra tal cual a *Direct Upload* | Cero configuración de build en Cloudflare |

**Convención de tipos**: `src/types.js` solo contiene `@typedef` y `export {};` (no genera código en runtime). Los demás archivos importan tipos con `@type {import('../types.js').MenuData}` o `@param {import('./types.js').Dish}`.

---

## 3. Criterios de aceptación

Cada criterio es verificable de forma objetiva.

| ID | Criterio | Cómo verificarlo |
|---|---|---|
| **AC-01** | Cero dependencias e instalaciones | No existen `package.json`, `package-lock.json`, `node_modules` ni `vite.config.*`; la carpeta se puede arrastrar directamente a Cloudflare Pages |
| **AC-02** | Tipado estricto sin compilador | Todos los `.js` llevan `// @ts-check`; `jsconfig.json` tiene `checkJs: true` y `strict: true`; el editor no reporta errores de tipos |
| **AC-03** | Arquitectura modular | `src/data`, `src/ui`, `src/utils` y `src/types.js` existen y ningún módulo de UI contiene datos de platillos |
| **AC-04** | Carta completa y editable | `src/data/menu.js` exporta `menu` con la carta real de La Campito (10 categorías y 109 platillos, ver «Estado vigente» y §12); cada platillo tiene `id`, `name`, `description`, `price` numérico, `category` válida, y opcionalmente `allergens`, `tags`, `available`, `featured`, `image`; cada categoría admite `note` opcional |
| **AC-05** | Navegación y filtrado | Botones de categoría (incluyendo «Todos») con `aria-pressed`, filtro activo visible al hacer scroll, y buscador que filtra por nombre/descripción ignorando mayúsculas y acentos |
| **AC-06** | Mobile-first y responsive | Diseño legible y sin desbordamiento horizontal de 320 px a 1440 px; áreas táctiles ≥ 40 px |
| **AC-07** | Accesibilidad | `lang="es"`, meta viewport, HTML semántico (`header`, `nav`, `main`, `section`, `article`, `footer`), anuncio conciso de resultados vía `<p role="status" aria-live="polite">`, foco visible, contraste AA y etiquetas ARIA en controles |
| **AC-08** | Robustez y seguridad | `validateMenu()` detecta precios no numéricos, categorías inexistentes, IDs duplicados y campos obligatorios faltantes; cero `innerHTML` con datos de la carta |
| **AC-09** | Rendimiento | Sin scripts ni fuentes externas obligatorias; el texto (HTML + CSS + JS) ronda 22 KB gzip y la única imagen *above the fold* es la insignia de la cabecera (webp ~88,5 KB, `fetchpriority="high"` y proporción 1:1 reservada), que desde el 29-12-2026 supera el presupuesto histórico de < 50 KB gzip para el peso inicial (la cifra de 16,7 KB gzip / 59,8 KB en claro de §10 corresponde al hito anterior); el resto de imágenes (si se añaden) con `loading="lazy"` y dimensión reservada |
| **AC-10** | Despliegue y QR | `README.md` documenta el *Direct Upload* y la generación del QR; `qr/imprimir.html` permite imprimir el QR con la URL configurable en un solo punto; `qr/menu-qr.svg` es el espacio reservado para el QR definitivo |
| **AC-11** | Vista previa local sin instalar | `serve.ps1` sirve el proyecto en `http://localhost:8000` usando solo .NET incluido en Windows |

---

## 4. Contratos compartidos (obligatorios para paralelizar)

> **Regla de oro**: los subagentes solo crean/editan los archivos de su lane y **deben respetar exactamente** estos nombres, firmas y clases CSS. Así el ensamblaje final no requiere refactorizaciones.

### 4.1 `src/types.js` (Lane A)

```js
// @ts-check
/**
 * @typedef {'gluten' | 'lactosa' | 'huevo' | 'frutos_secos' | 'soja' | 'pescado' | 'marisco' | 'sesamo' | 'apio' | 'mostaza' | 'sulfitos'} AllergenId
 * @typedef {{ id: string, label: string, icon?: string, note?: string }} Category
 * @typedef {{
 *   id: string,
 *   name: string,
 *   description: string,
 *   price: number,
 *   category: string,
 *   allergens?: AllergenId[],
 *   tags?: string[],
 *   image?: string,
 *   available?: boolean,
 *   featured?: boolean
 * }} Dish
 * @typedef {{ name: string, tagline: string, currency: string, locale: string, hours?: string, address?: string, phone?: string }} RestaurantInfo
 * @typedef {{ restaurant: RestaurantInfo, categories: Category[], dishes: Dish[], allergenLegend: Record<string, string> }} MenuData
 */
export {};
```

### 4.2 `src/data/menu.js` (Lane A)

```js
// @ts-check
/** @type {import('../types.js').MenuData} */
export const menu = { /* ... */ };
```

> **Actualizado 28-12-2026.** El contrato original de ejemplo (4–5 categorías y ≥16 platillos con `MXN`/`es-MX`) quedó sustituido por la carta real; el estado vigente es:

- `restaurant`: La Campito, eslogan «Comida al paso», `currency: 'CLP'`, `locale: 'es-CL'`, dirección «Arturo Pratt 74, El Tabo» (actualizada el 29-12-2026 según la insignia del local; sin horario ni teléfono por decisión del local).
- `categories`: 10 categorías (`promociones`, `colaciones` con `note`, `hamburguesas`, `churrascos`, `sandwiches`, `completos`, `empanadas`, `papas`, `sushi`, `bebidas`). `note` es opcional y solo `colaciones` lo usa.
- `dishes`: 109 platillos, todos con `category` existente en `categories`; 3 con `featured: true`, 0 con `available: false` y sin `allergens` ni `tags` declarados por ahora.
- `allergenLegend`: vacío (`{}`) hasta que el local confirme alérgenos; el pie muestra la nota general.

### 4.3 `src/utils/format.js` (Lane A)

```js
// @ts-check
/** @param {number} amount @param {string} locale @param {string} currency @returns {string} */
export function formatPrice(amount, locale, currency) { /* Intl.NumberFormat, con fallback seguro */ }
```

### 4.4 `src/utils/validate.js` (Lane A)

```js
// @ts-check
/** @param {import('../types.js').MenuData} data @returns {string[]} */
export function validateMenu(data) { /* devuelve mensajes de error en español; [] = válido */ }
```

Valida: campos obligatorios de `restaurant`, categorías con `id`/`label` únicos y `note` de tipo texto si existe (añadido el 28-12-2026), platillos con `id`/`name`/`description` no vacíos, `price` número finito ≥ 0, `category` existente, alérgenos conocidos en `allergenLegend`, y `id` de platillo no duplicado.

### 4.5 Módulos de UI (Lane B) — todos devuelven `HTMLElement`, sin efectos secundarios globales

| Archivo | Firma exacta | Contenedor raíz |
|---|---|---|
| `src/ui/header.js` | `createHeader(restaurant: RestaurantInfo): HTMLElement` | `<header class="site-header">` |
| `src/ui/search.js` | `createSearch(onChange: (query: string) => void): HTMLElement` | `<div class="search-box">` con `<span class="search-box__icon" aria-hidden="true">` (lupa decorativa, añadida el 28-12-2026) e `<input type="search" class="search-box__input" aria-label="Buscar platillos" placeholder="Buscar">` |
| `src/ui/categories.js` | `createCategoryNav(categories: Category[], onChange: (categoryId: string) => void): HTMLElement` y `setActiveCategory(nav: HTMLElement, categoryId: string): void` | `<nav class="category-nav" aria-label="Categorías">` con `<button type="button" class="category-btn" data-category="..." aria-pressed="true|false">`; texto plano, sin emojis |
| `src/ui/dishCard.js` | `createDishCard(dish: Dish, data: MenuData): HTMLElement` | `<article class="dish-card">` |
| `src/ui/footer.js` | `createFooter(data: MenuData): HTMLElement` | `<footer class="site-footer">` con `.allergen-legend` |

Detalles de `createDishCard` (actualizado en P2):
- Usa `formatPrice(dish.price, data.restaurant.locale, data.restaurant.currency)` importándola de `../utils/format.js`.
- Clases: `.dish-card__head`, `.dish-card__title`, `.dish-card__price`, `.dish-card__desc`, `.dish-card__meta`, `.dish-card__featured`, `.dish-card__allergens`, `.badge` (solo para «Agotado»).
- Si `dish.featured` o `dish.tags?.length`: `<p class="dish-card__meta">` con un `<span class="dish-card__featured">Destacado</span>` cuando `dish.featured` sea verdadero y, si hay `tags`, el texto `tags.join(' · ')` (p. ej. «vegano · sin gluten»), separado con `' · '` cuando coinciden (p. ej. «Destacado · vegano»). «Destacado» es una marca tipográfica en texto de acento, **no** una insignia; `.badge` se reserva para la excepción real «Agotado».
- Si `dish.allergens?.length`: `<p class="dish-card__allergens">` con `textContent = 'Alérgenos: ' + dish.allergens.map((id) => data.allergenLegend[id] ?? id).join(', ')`. La leyenda del pie `.allergen-legend` / `.allergen-legend__item` permanece igual, en texto legible.
- Si `dish.available === false`, añade la clase `dish-card--unavailable` al `<article>` y el badge «Agotado».
- Si `dish.image` existe, `<img class="dish-card__image" loading="lazy" alt="...">` (solo con fotos reales del local, nunca de stock ni generadas; la carta real aún no tiene).
- Todo el texto se inserta con `textContent`, nunca `innerHTML` con datos.

Detalles de `createCategoryNav`:
- El primer botón es «Todos» con `data-category="all"` y `aria-pressed="true"` por defecto.
- `button.textContent = item.label;`: `icon?: string` se conserva opcional en el tipo por compatibilidad, pero la navegación lo ignora (sin emojis en categorías ni en «Todos»).
- `setActiveCategory` actualiza `aria-pressed` de todos los botones del `nav`.
- La nota de categoría (`Category.note`) no la crea este módulo: `src/main.js` inserta `<p class="category-note">` con el texto de `note` cuando la categoría activa lo tiene (ver §4.7).

### 4.6 `index.html` (Coordinador)

```html
<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="Menú digital del restaurante">
    <title>Menú</title>
    <link rel="icon" href="./assets/favicon.svg" type="image/svg+xml">
    <link rel="apple-touch-icon" sizes="180x180" href="./assets/apple-touch-icon.png">
    <link rel="preload" as="image" href="./assets/logo-la-campito.webp" type="image/webp">
    <link rel="stylesheet" href="./styles/tokens.css">
    <link rel="stylesheet" href="./styles/base.css">
    <link rel="stylesheet" href="./styles/components.css">
  </head>
  <body>
    <div id="app">
      <noscript>Activa JavaScript para ver el menú.</noscript>
    </div>
    <script type="module" src="./src/main.js"></script>
  </body>
</html>
```

### 4.7 `src/main.js` (Coordinador) — actualizado 28-12-2026

- Importa `menu`, `normalizeText` (de `utils/format.js`), `validateMenu` y los creadores de UI; define `PAGE_SIZE = 12`.
- Ejecuta `validateMenu(menu)`: si hay errores, `console.error` y muestra `<div class="menu-warning" role="alert">` con aviso no bloqueante.
- Monta en `#app`: `header` (fuera del `.container`), `<div class="container">` con `search`, `categoryNav`, `<p class="sr-only" role="status" aria-live="polite">` (contador conciso), `<section id="menu-list" class="menu-list" aria-label="Platillos del menú">`, `<div class="menu-pagination" hidden>` (tarjeta con `.menu-pagination__count`, `.menu-pagination__actions` y los botones `.pagination-btn.pagination-btn--primary` «Cargar más» y `.pagination-btn.pagination-btn--secondary` «Mostrar todo»), y `footer` al final.
- Estado: `activeCategory = 'all'`, `query = ''`, `visibleLimit = PAGE_SIZE`.
- `render()`: filtra por categoría y búsqueda usando un índice precalculado de palabras con `normalizeText` sobre nombre + descripción + etiqueta de categoría + etiquetas libres (ignora mayúsculas y acentos; cada palabra de la consulta debe ser el inicio de alguna palabra del índice, de modo que «pino» no coincide con «champiñón» y «sushi» reúne toda la categoría); calcula `total`, `shownCount = Math.min(total, visibleLimit)`; actualiza `status` con «Mostrando X de Y platillos» si `shownCount < total`, o «N platillo(s)» si se muestran todos; limpia `#menu-list` con `replaceChildren()`.
  - Si `total === 0`: oculta la paginación e inserta `<p class="empty-state">` con «Sin resultados» y `<button type="button" class="empty-state__action">Ver todos</button>`, que resetea `activeCategory = 'all'`, `query = ''`, `visibleLimit = PAGE_SIZE` y limpia el input.
  - Si hay resultados y la categoría activa tiene `note`: inserta `<p class="category-note">` antes de las tarjetas (en «Todos» no hay nota).
  - Inserta las tarjetas de `shown` y muestra `.menu-pagination` con «Mostrando X de Y platillos» solo si `remaining > 0`; en caso contrario la oculta.
- Eventos: «Cargar más» suma `PAGE_SIZE` a `visibleLimit` y vuelve a renderizar; «Mostrar todo» pone `visibleLimit = Infinity`; cambiar de categoría o escribir en el buscador reinicia `visibleLimit = PAGE_SIZE`; al cambiar de categoría se llama a `revealResults()` y `centerActiveCategory()`.
- `revealResults()` recoloca el listado bajo la barra fija si quedó tapado; `centerActiveCategory()` centra la píldora activa en el carrusel (scroll suave, o inmediato con `prefers-reduced-motion`).
- Actualiza `<title>` con `menu.restaurant.name`.

### 4.8 Contrato CSS (Lane C) — histórico (contrato P2, superado por el rediseño de 28-12-2026)

> **Histórico.** Lo que sigue describe el contrato visual de la etapa P2 («membrete de carta impresa»), ya sustituido por la nueva dirección visual descrita en «Estado vigente» y en §12. No usar estos valores como especificación actual: la fuente de verdad de colores, degradados, radios, sombras y tipografía es `styles/tokens.css`, y los estilos vigentes están en `styles/base.css` y `styles/components.css`.

`styles/tokens.css` define en `:root`:
`--color-bg`, `--color-surface`, `--color-surface-muted` (`#f3ece3`), `--color-text`, `--color-muted`, `--color-accent`, `--color-accent-contrast`, `--color-border`, `--radius-xs` (`4px`), `--radius-sm` (`6px`), `--radius-md` (`10px`), `--radius-lg` (`14px`), `--space-1`, `--space-2`, `--space-3`, `--space-4`, `--space-5`, `--space-6`, `--font-sans`, `--font-display`, `--content-width` (`680px`), `--header-height`, `--category-nav-height`, `--ease-out` (`cubic-bezier(0.22, 1, 0.36, 1)`), `--duration-fast` (`150ms`). `--shadow-card` queda opcional/retirado (ya no se usa en las tarjetas).

Escala de radios por tamaño: `--radius-xs` para badges y etiquetas, `--radius-sm` para controles pequeños, `--radius-md` para botones e inputs, `--radius-lg` para superficies grandes. `--font-sans` se declara explícitamente (sin `system-ui`): sans legible para descripciones y metadatos; `--font-display` conserva la serif de carta para nombres y títulos. `h1, h2, h3`: `font-weight: 400`, `line-height: 1.15`; `.dish-card__title`: `1.1875rem` / `500`; `.dish-card__price`: `1.0625rem` / `500` / `font-variant-numeric: tabular-nums`; `.site-header__name` sin `letter-spacing` negativo.

`styles/base.css`: reset, `body`, tipografía, `.container` (ancho máximo `--content-width + 2 × --space-4`, una sola columna de lectura), `.sr-only`, `:focus-visible`, `img { max-width: 100% }`.

`styles/components.css`: estilos para **todas** las clases listadas en las secciones 4.5 y 4.7, plus (contrato tras P2):
- `.site-header` como **membrete de carta impresa** sobre `var(--color-bg)` (sin bloque de color ni degradados): nombre en serif (`--color-text`), eslogan y meta en texto pequeño (`--color-muted`) y una sola regla fina `1px solid var(--color-accent)` en el borde inferior del `.container` de la cabecera. En móvil se apila en columna; desde 720 px el nombre va a la izquierda y el eslogan/meta a la derecha (grid de 2 columnas).
- `.category-nav` con `position: sticky; top: 0;`, scroll horizontal y sin margen inferior; la primera tarjeta aporta su `padding-top`.
- `.category-btn` con `border-radius: var(--radius-sm)` y `font-weight: 500`; `.category-btn[aria-pressed="true"]` = superficie (`var(--color-surface)`) + borde acento + texto acento, sin relleno de acento ni negrita 700; `:hover` solo dentro de `@media (hover: hover)`.
- `.badge` con `border-radius: var(--radius-xs)`, `font-weight: 500`, sin mayúsculas ni `letter-spacing`; se usa solo para «Agotado», con fondo `var(--color-text)` y color `var(--color-surface)` (texto legible).
- `.menu-list`: **una sola columna en todos los anchos** (`grid-template-columns: minmax(0, 1fr)`, `gap: 0`), sin regla de 2 columnas a 720 px; en escritorio queda centrada dentro de `--content-width` (680 px).
- `.dish-card` sin sombra ni hover que amplía sombra: `padding: var(--space-4) 0`, fondo transparente y divisor `border-bottom: 1px solid var(--color-border)`; precio alineado a la derecha.
- `.dish-card__meta` y `.dish-card__allergens` como texto sobrio (`color: var(--color-muted)`; `.dish-card__allergens` en `font-weight: 500`). `.dish-card__featured` dentro de `.dish-card__meta`: `color: var(--color-accent)` y `font-weight: 500` (marca tipográfica de «Destacado», sin caja).
- `.dish-card--unavailable`: banda `var(--color-surface-muted)` (`#f3ece3`) que sobresale `var(--space-3)` a cada lado con padding simétrico (el texto no toca el borde), título/precio en `var(--color-muted)` (contraste medido 5,93:1), sin atenuación global.
- Movimiento: transiciones solo de `color`, `background-color` y `border-color` con `var(--duration-fast) var(--ease-out)` (150 ms, `cubic-bezier(0.22, 1, 0.36, 1)`); `prefers-reduced-motion` desactiva transiciones y scroll suave (también en `centerActiveCategory` de `main.js`).
- `.menu-warning` sin `border-left` decorativo; `.empty-state` y `.empty-state__action` («Ver todos»).
- `@media print` en `qr/imprimir.html` (no en components.css).

Paleta cálida y legible (terracota/crema), 100% personalizable cambiando solo `tokens.css`.

### 4.9 Estado de la dirección visual (P0 + P1 + P2, datos reales) — histórico

> **Histórico (hasta el 27-12-2026).** Cifras y descripción corresponden a la versión anterior al rediseño (9 categorías, 95 platillos). El estado vigente está en «Estado vigente» y en §12.

Ejecutados y verificados P0, P1 y P2 de [`docs/UNSLOP-PLAN-ACCION.md`](./docs/UNSLOP-PLAN-ACCION.md) sobre la **carta real** de La Campito (9 categorías, 95 platillos, 3 destacados, sin agotados ni alérgenos declarados): cabecera tipo membrete con regla fina, sin emojis ni píldoras, «Destacado» como texto tipográfico, badges solo para «Agotado», jerarquía 400/500 con precios `tabular-nums`, divisores hairline, una sola columna de 680 px también en escritorio y movimiento con una única curva (150 ms). Diseño **mobile-first** comprobado en 320 / 375 / 768 / 1440 px (equivalente útil 305 / 360 / 753 / 1425) sin desbordamiento horizontal; contraste mínimo **6,15:1** en 304 elementos de texto (0 por debajo de AA), `validateMenu(menu) === []`, 0 errores de consola.

**Peso (carta real):** 61.212 bytes (59,8 KB) en claro — `src/data/menu.js` aporta 25,3 KB con sus comentarios de fuente — y **17.062 bytes (16,7 KB) con gzip**, por debajo del presupuesto de 50 KB transferido.

**Fotografía real:** no se añade ninguna porque las fotos de `Menus/` son de las pizarras/carteles de precios, no de platos; `dish.image` y `.dish-card__image` quedan listos para 2–4 fotos propias del local. Alternativa sin JavaScript: descartada por duplicar el mantenimiento de los 95 platos.

Pendiente: confirmar con el local los puntos «CONFIRMAR» de `src/data/menu.js`, fotos reales si las quieren, publicar en Cloudflare Pages y generar el QR.

---

## 5. Catálogo de archivos y responsables

| Archivo | Lane | Descripción |
|---|---|---|
| `plan.md` | Coordinador | Este documento |
| `index.html` | Coordinador | Shell HTML |
| `jsconfig.json` | Coordinador | `checkJs` + `strict` para el editor |
| `src/main.js` | Coordinador | Ensamblaje, estado, filtrado |
| `serve.ps1` | Coordinador | Servidor local sin instalaciones |
| `src/types.js` | A — Datos y tipos | `@typedef` de dominio |
| `src/data/menu.js` | A — Datos y tipos | Carta real de La Campito (único archivo a editar) |
| `src/utils/format.js` | A — Datos y tipos | Formato de precio |
| `src/utils/validate.js` | A — Datos y tipos | Validación en runtime |
| `src/ui/header.js` | B — Componentes UI | Cabecera del restaurante |
| `src/ui/search.js` | B — Componentes UI | Buscador |
| `src/ui/categories.js` | B — Componentes UI | Navegación de categorías |
| `src/ui/dishCard.js` | B — Componentes UI | Tarjeta de platillo |
| `src/ui/footer.js` | B — Componentes UI | Pie + leyenda de alérgenos |
| `styles/tokens.css` | C — Estilos | Variables de diseño |
| `styles/base.css` | C — Estilos | Base y accesibilidad |
| `styles/components.css` | C — Estilos | Componentes y responsive |
| `assets/favicon.svg` | C — Estilos | Icono SVG inline (renovado en el rediseño) |
| `assets/logo-la-campito.webp` | C — Estilos | Insignia/logo del local para la cabecera (560 × 560 px, webp con fondo transparente; 29-12-2026) |
| `assets/apple-touch-icon.png` | C — Estilos | Icono táctil de iOS 180 × 180 px con la insignia sobre degradado de marca (29-12-2026) |
| `assets/header-food.svg` | C — Estilos | Ilustración vectorial decorativa de comida para la cabecera (rediseño); sin uso desde el 29-12-2026, se conserva |
| `assets/header-doodles.svg` | C — Estilos | Ilustraciones vectoriales decorativas de apoyo para la cabecera (rediseño) |
| `assets/icon-search.svg` | C — Estilos | Lupa decorativa del buscador (rediseño) |
| `docs/` | Histórico | Notas internas de investigación, auditoría y plan de diseño (la página no las usa) |
| `README.md` | D — Docs y QR | Guía completa de uso y despliegue |
| `qr/imprimir.html` | D — Docs y QR | Hoja imprimible del QR |
| `qr/README.md` | D — Docs y QR | Instrucciones de generación e impresión del QR |
| `qr/menu-qr.svg` | Post-publicación | QR definitivo (se genera al tener la URL) |

---

## 6. Desglose de tareas y paralelización

Modelo de subagentes solicitado: **`opencode/hy4-flash-free`** (proveedor `opencode`, modelo `hy4-flash-free`).

Las 4 lanes son **independientes** porque los contratos de la sección 4 fijan de antemano tipos, firmas, rutas y clases CSS. Ninguna lane escribe archivos de otra.

### Lane A — Datos, tipos y utilidades (`subagent: general`)
1. Crear `src/types.js` con los `@typedef` de la §4.1 y `// @ts-check`.
2. Crear `src/data/menu.js` con `menu` tipado (§4.2), ≥4 categorías y ≥16 platillos de ejemplo coherentes, con alérgenos, etiquetas, destacados y agotados.
3. Crear `src/utils/format.js` con `formatPrice` (§4.3) usando `Intl.NumberFormat` y fallback si `locale`/`currency` fallan.
4. Crear `src/utils/validate.js` con `validateMenu` (§4.4), devolviendo `string[]` descriptivos.
5. **Hecho cuando**: los 4 archivos existen, tienen `// @ts-check`, y `menu` pasa `validateMenu` sin errores.

### Lane B — Componentes UI (`subagent: general`)
1. Crear `src/ui/header.js`, `src/ui/search.js`, `src/ui/categories.js`, `src/ui/dishCard.js`, `src/ui/footer.js` respetando las firmas y clases de la §4.5.
2. Usar exclusivamente `document.createElement` + `textContent` (nunca `innerHTML`).
3. Incluir `// @ts-check` y tipos JSDoc en parámetros y retornos.
4. **Hecho cuando**: los 5 módulos exportan las funciones exactas del contrato y no contienen datos de platillos.

### Lane C — Estilos y assets (`subagent: general`)
1. Crear `styles/tokens.css` con todas las variables de la §4.8.
2. Crear `styles/base.css` con reset, tipografía, `.container`, `.sr-only`, `:focus-visible`.
3. Crear `styles/components.css` cubriendo **todas** las clases de las §4.5 y 4.7, mobile-first, sticky nav, grid responsive y estados ARIA.
4. Crear `assets/favicon.svg` (icono de cubierto/plato simple, sin texto).
5. **Hecho cuando**: no queda ninguna clase del contrato sin estilo y el diseño funciona de 320 px a 1440 px sin desbordamiento.

### Lane D — Documentación y QR (`subagent: general`)
1. Crear `README.md`: descripción, estructura de carpetas, cómo editar la carta y los colores, vista previa con `serve.ps1`, publicación en Cloudflare Pages (*Direct Upload*, sin build), actualización sin cambiar el QR, notas sobre `@ts-check`, y roadmap de extensiones futuras.
2. Crear `qr/imprimir.html`: página autocontenida con `const MENU_URL = 'https://TU-PROYECTO.pages.dev';` claramente marcada para reemplazar, `<img src="./menu-qr.svg" alt="Código QR del menú">`, texto de la URL, y `@media print` para imprimir limpio en una hoja.
3. Crear `qr/README.md`: pasos para generar el QR gratuitamente una vez publicado (herramienta web, sin instalar nada), guardarlo como `qr/menu-qr.svg`, imprimir y colocarlo en mesas; advertencia de no imprimir hasta tener la URL definitiva.
4. **Hecho cuando**: la documentación cubre todo el flujo de principio a fin y `qr/imprimir.html` es imprimible sin dependencias.

### Coordinador (agente principal, en paralelo a las lanes)
1. Escribir `plan.md`.
2. Crear `jsconfig.json` (`compilerOptions`: `target: ES2022`, `module: ESNext`, `moduleResolution: bundler`, `allowJs: true`, `checkJs: true`, `strict: true`, `noEmit: true`, `lib: ["ES2022", "DOM", "DOM.Iterable"]`; `include: ["src/**/*.js"]`).
3. Crear `index.html` según §4.6.
4. Crear `src/main.js` según §4.7.
5. Crear `serve.ps1` (HttpListener en `http://localhost:8000`, MIME types para `.html`, `.js`, `.css`, `.svg`, `.png`, `.webp`, `.jpg`, sin instalaciones).
6. Tras completar las 4 lanes: integración, verificación de todos los AC y ajustes finales.

### Grafo de dependencias

```
plan.md (contratos) ──┬──> Lane A (types/data/utils) ──┐
                      ├──> Lane B (ui/*) ──────────────┤
                      ├──> Lane C (styles/*, assets) ───┼──> Integración y verificación (Coordinador)
                      ├──> Lane D (README, qr/*) ───────┘
                      └──> Coordinador (index, main, jsconfig, serve.ps1)
```

Todas las lanes arrancan **simultáneamente**; la integración ocurre al final.

---

## 7. Checklist de verificación final (antes de publicar)

- [ ] AC-01: sin archivos de build ni dependencias.
- [ ] AC-02: `// @ts-check` en todos los `.js` y `jsconfig.json` con `checkJs`/`strict`; cero errores en el editor.
- [ ] AC-03: datos, UI y utilidades separados.
- [ ] AC-04: `validateMenu(menu)` devuelve `[]`.
- [ ] AC-05: filtro por categoría y buscador (incluyendo acentos) funcionan.
- [ ] AC-06: sin scroll horizontal a 320 px, 375 px, 768 px y 1440 px.
- [ ] AC-07: navegación por teclado, foco visible, `aria-pressed` y `aria-live`.
- [ ] AC-08: sin `innerHTML` con datos de la carta; validación activa.
- [ ] AC-09: peso total de archivos servidos < 50 KB.
- [ ] AC-10: `README.md`, `qr/imprimir.html` y `qr/README.md` completos.
- [ ] AC-11: `serve.ps1` levanta la vista previa sin instalar nada.

---

## 8. Publicación y QR (pasos posteriores a la implementación)

1. Revisar en local: `powershell -ExecutionPolicy Bypass -File .\serve.ps1` → `http://localhost:8000`.
2. Cloudflare Dashboard → **Workers & Pages → Create → Pages → Direct Upload**.
3. Nombre del proyecto (ej. `mi-restaurante-menu`) → **arrastrar la carpeta del proyecto** → *Deploy*.
4. Abrir la URL `https://mi-restaurante-menu.pages.dev` desde el celular y validar.
5. Generar el QR gratuitamente (sin instalar) apuntando a esa URL y guardarlo como `qr/menu-qr.svg`; reemplazar `MENU_URL` en `qr/imprimir.html` e imprimir.
6. **Actualizar la carta en el futuro**: editar `src/data/menu.js` y volver a arrastrar la carpeta al **mismo proyecto**. La URL de producción permanece igual, por lo que los QR impresos siguen siendo válidos.

> ⚠️ No imprimir los QR hasta confirmar la URL definitiva. Si se cambia de proyecto o de dominio afterward, habrá que regenerar e imprimir los QR.

---

## 9. Riesgos y mitigaciones

| Riesgo | Mitigación |
|---|---|
| ES Modules no funcionan abriendo `index.html` con doble clic (`file://`) | `serve.ps1` para vista previa local o probar directamente en Cloudflare Pages |
| El editor no marca errores de JSDoc si está desactivado | `validateMenu()` reporta errores en consola al cargar la página |
| Desalineación entre lanes paralelas | Contratos exactos de la §4 + verificación final del checklist |
| Cambios de precios con caracteres raros o acentos | `textContent` + `Intl.NumberFormat` + búsqueda normalizada |
| URL del QR cambia al re-desplegar | Re-arrastrar siempre al mismo proyecto de Cloudflare Pages; dominio propio opcional más adelante |

---

## 10. Estado de ejecución — hito v1 (histórico, 27-12-2026)

> **Histórico.** Checklist y prueba en navegador de la primera versión con los datos reales de entonces (9 categorías, 95 platillos, diseño P2). Las cifras de peso y de tarjetas ya no están vigentes; consúltese «Estado vigente» y §12.

Implementación completada en 4 lanes paralelas con `opencode/hy4-flash-free` + integración del coordinador.

- [x] AC-01 Cero dependencias e instalaciones (sin `package.json`, `node_modules` ni build).
- [x] AC-02 `// @ts-check` en los 11 archivos `.js` de `src/`, `jsconfig.json` con `checkJs` y `strict`.
- [x] AC-03 Datos, UI y utilidades separados; `src/data/menu.js` es el único archivo de carta.
- [x] AC-04 Carta real de La Campito: 9 categorías y 95 platillos (3 destacados, 0 agotados, 0 alérgenos declarados); `validateMenu(menu)` devuelve `[]`.
- [x] AC-05 Filtro por categoría, «Todos», buscador sin acentos y estado vacío (probado en navegador en el hito v1; ver «Estado vigente» y §12).
- [x] AC-06 Sin desbordamiento horizontal; diseño mobile-first de 320 px a 1440 px.
- [x] AC-07 HTML semántico, `aria-pressed`, `aria-live`, `aria-label`, foco visible y contraste AA.
- [x] AC-08 Sin `innerHTML` con datos de la carta; validación defensiva en runtime.
- [x] AC-09 Sin librerías ni fuentes externas; con la carta real, 16,7 KB transferidos con gzip (59,8 KB en claro).
- [x] AC-10 `README.md`, `qr/imprimir.html` y `qr/README.md` listos; `qr/menu-qr.svg` queda para generar tras publicar.
- [x] AC-11 `serve.ps1` validado sintácticamente y usado para la prueba en navegador.

**Prueba en navegador (Chromium vía `serve.ps1`, estado tras datos reales + P2)**: 95 tarjetas renderizadas, 0 errores de consola, filtro `Empanadas` → 18 platos, `Bebidas` → 12, búsqueda `'cafe'` → 2 platos (acentos ignorados), búsqueda sin resultados → «Sin resultados» + «Ver todos» → 95 platos, 0 desbordamiento horizontal de 320 a 1440 px. `qr/imprimir.html` muestra el aviso de QR pendiente mientras `qr/menu-qr.svg` no exista (404 esperado de ese archivo).

**Pendiente fuera del entorno local**: publicar en Cloudflare Pages, generar `qr/menu-qr.svg` con la URL definitiva y reemplazar `MENU_URL` en `qr/imprimir.html`.

---

## 11. Auditoría mobile-first (segunda pasada, verificada) — histórico

> **Histórico (hito P2, 27-12-2026).** Medidas y pruebas corresponden a la versión anterior al rediseño; se conservan como registro de las decisiones mobile-first que siguen aplicando (base para 320 px, táctil ≥ 44 px, teclado, `aria-live` conciso, hover solo con puntero).

Se ejecutaron dos auditorías en paralelo (`opencode/hy4-flash-free`: CSS/layout y JS/UX) más pruebas reales en iframes con viewports de **305, 360, 375 y 415 px** (equivalentes a teléfonos de 320–430 px con scrollbar).

**Correcciones aplicadas**

| Ámbito | Cambio | Beneficio en móvil |
|---|---|---|
| Cascada | Base escrita para 320 px y mejoras con `@media (min-width: 361px)` y `720px` (eliminado `max-width: 360px`) | Mobile-first estricto, menos CSS sobrescrito |
| Cabecera | `padding-block` base `16px`, tagline `0.92rem`, meta `0.82rem`; crece en pantallas anchas | De ~345 px a **203 px** a 305 px: la carta entra en la primera pantalla |
| Legibilidad | Descripción `1rem`, tags/alérgenos `0.85rem`, badges `0.8rem` | Alérgenos (info crítica) pasan de 12,5 px a **13,6 px** |
| Táctil | Input `max(1rem, 16px)`, botones 44 px, `gap` 12 px y `overscroll-behavior-x: contain` en el carrusel | Sin zoom automático en iOS, pulgar cómodo, sin navegación atrás accidental |
| Buscador | `enterkeyhint="search"`, `autocomplete="off"`, `spellcheck="false"` y botón nativo de borrado restaurado | Mejor teclado virtual y limpieza rápida con una pulsación |
| Sticky + filtros | `--category-nav-height: 72px`, `scroll-margin-top` acorde, `revealResults()` y `centerActiveCategory()` al cambiar categoría | Los resultados nunca quedan bajo la barra fija y el botón activo se centra en el carrusel |
| Accesibilidad | `aria-live="polite"` movido de `#menu-list` a `<p role="status" class="sr-only">` con «N platillos» | TalkBack/VoiceOver anuncia el conteo sin leer 25 tarjetas en cada tecla |
| Rendimiento | Caché de `Intl.NumberFormat` en `format.js` e índice de búsqueda precalculado en `main.js` | Menos trabajo por pulsación en móviles de gama baja |
| Robustez y viewport | Aviso visible con ruta del archivo (sin exigir consola), guarda ante secciones faltantes, `100dvh`, `env(safe-area-inset-*)`, hover solo en `(hover: hover)` | Mejor en iOS Safari, pantallas con notch y datos editados a mano |

**Verificación final en móvil**: 1 columna, `overflow: false` en los 4 anchos, cabecera 187–209 px, input 16 px / 44 px, botones 44 px, sin errores de consola; al filtrar desde el final del documento el listado se recoloca a `72 px` (justo bajo la barra sticky), `Extras` se centra visiblemente en el carrusel y el estado anuncia «4 platillos» / «3 platillos».

---

## 12. Estado vigente tras la actualización del 28-12-2026

- **Carta:** La Campito, Arturo Pratt 74, El Tabo · **10 categorías** · **109 platillos** (promociones 8, colaciones 5, hamburguesas 11, churrascos 8, sándwiches 9, completos 11, empanadas 18, papas y picoteo 24, sushi 3, bebidas 12) · 3 destacados (`4 hamburguesas`, `La Campito`, `Chorrillana grande`) · 0 agotados · `allergenLegend: {}` (nota general de alérgenos en el pie) · `validateMenu(menu) === []`.
- **Contenido actualizado:** categoría Colaciones con `note` propia; «Pino» y «Pino merkén»; «pollo cocido desmenuzado» en lugar de «pollo asado» (`sandwich-pollo-cocido-desmenuzado`); promoción «5 completos o italianos» ($11.000); completos y AS separados por variedad; categoría Sushi (`id: 'sushi'`) con Hand roll ($4.000), Sushi burger ($5.000) y Salsa extra ($500) como ítem aparte; sin la promo «Hand roll + 3 salsas + bebida». Detalle completo en «Estado vigente».
- **Carga gradual y búsqueda:** `PAGE_SIZE = 12`; «Cargar más» (+12) y «Mostrar todo» en la tarjeta `.menu-pagination`; la paginación se oculta cuando no quedan platillos por revelar; el contador `role="status"` anuncia «Mostrando X de Y platillos» cuando falta algo por mostrar; búsqueda sin distinguir mayúsculas ni acentos, por inicio de palabra y sobre nombre, descripción, categoría y etiquetas, con lupa decorativa `.search-box__icon`; estado vacío con «Ver todos».
- **Dirección visual (rediseño aplicado, estilos en `styles/`; insignia del local desde el 29-12-2026, ver §13):** cabecera *full-bleed* con degradado rojo→naranja presidida por la insignia `assets/logo-la-campito.webp` y el patrón vectorial `assets/header-doodles.svg` (`assets/header-food.svg` queda sin uso y se conserva), fondo crema, buscador blanco redondeado con lupa (`assets/icon-search.svg`), píldoras de categoría con la activa roja y texto blanco, tarjetas blancas redondeadas con título oscuro en negrita y precio rojo, nota de categoría destacada (`.category-note`), paginación en tarjeta y pie oscuro cálido; favicon renovado. Sin fuentes externas ni dependencias, mobile-first, una sola columna de 680 px, accesible AA y sin scroll horizontal. `styles/tokens.css` es la fuente de verdad de los valores visuales (no se fijan valores hexadecimales en esta documentación porque pueden cambiar).
- **Arquitectura:** sin dependencias ni build; `// @ts-check` + JSDoc en los `.js` de `src/`, `jsconfig.json` con `checkJs` y `strict`, `validateMenu()` en runtime (incluida la validación de `Category.note`), rutas relativas y publicación por *Direct Upload* en Cloudflare Pages.
- **QR y despliegue:** sin cambios. Misma URL `https://<proyecto>.pages.dev`; `qr/README.md`, `qr/imprimir.html` y `qr/menu-qr.svg` no se tocan; los QR ya impresos siguen siendo válidos.
- **Fotos reales:** no hay fotos de platos; la única fotografía del local en la página es la **insignia/logo** de la cabecera (`assets/logo-la-campito.webp`, extraída de `Menus/Primera Vista/`), y el resto de ilustraciones de `assets/` son vectoriales y decorativas (nunca fotos de stock ni imágenes generadas); las imágenes de `Menus/` son pizarras y carteles de precios.
- **Pendientes:** confirmaciones marcadas «CONFIRMAR» en `src/data/menu.js` (nombre «Luco Tocino», ingredientes exactos de las variedades de completos y AS, tamaños de porciones, bebida de $1.700), alérgenos cuando el local los confirme, fotos propias opcionales, y publicación en Cloudflare Pages + generación de `qr/menu-qr.svg` y `MENU_URL` si aún no se ha hecho. La dirección ya no está pendiente: se tomó de la insignia del local el 29-12-2026 (ver §13). El rediseño CSS, la insignia y los assets decorativos ya están aplicados y verificados.

---

## 13. Actualización 29-12-2026 — insignia del local y dirección

- **Origen:** `Menus/Primera Vista/WhatsApp Image 2026-12-28 at 20.52.07.jpeg` (1287 × 1222 px, ~261 KB), insignia circular «La Campito» con gorro de chef, ilustraciones de comida y el letrero «Arturo Pratt 74 / El Tabo». El archivo original no se modifica ni se mueve.
- **Asset web (`assets/logo-la-campito.webp`):** 560 × 560 px, webp con canal alfa, ~88,5 KB (90.644 bytes), calidad 84. Se generó desde la foto con el navegador (canvas): relleno por inundación desde los bordes para volver transparente el fondo blanco exterior (sin tocar los blancos interiores de la insignia), erosión de 1 px + desenfoque leve para evitar halo, silueta real recortada (incluye los rayos del sol que sobresalen del anillo), y se completó el pequeño tramo del anillo amarillo que quedaba cortado por los bordes superior e inferior de la foto. Al medir 560 px cubre con holgura pantallas 2× (se muestra a 96–150 px en móvil y 250 px en escritorio).
- **Cabecera:** `src/ui/header.js` sustituye la ilustración decorativa por una `<img class="site-header__logo">` (src `./assets/logo-la-campito.webp`, alt «Logo de La Campito», `width`/`height` 560, `decoding="async"`, `loading="eager"`, `fetchpriority="high"`). `styles/components.css` elimina `.site-header .container::after` (que pintaba `header-food.svg`) y estiliza `.site-header__logo` en el área `art` de la rejilla, cuadrada (`aspect-ratio: 1 / 1`), con la misma animación `header-float`, sombra cálida y sin `border-radius` (el recorte transparente ya es la silueta). Los tokens `--header-art-width-mobile` / `--header-art-width-desktop` y `--header-glow` se mantienen y el halo sigue centrado tras la insignia. El `<h1>` textual «La Campito» se conserva por semántica y SEO.
- **Iconos:** `index.html` añade `<link rel="apple-touch-icon" sizes="180x180" href="./assets/apple-touch-icon.png">` (PNG 180 × 180, insignia sobre degradado de marca) y `<link rel="preload" as="image" href="./assets/logo-la-campito.webp" type="image/webp">`. `assets/favicon.svg` sigue siendo el favicon. `assets/header-food.svg` deja de referenciarse y se conserva en `assets/` como respaldo.
- **Dirección:** `src/data/menu.js` → `address: 'Arturo Pratt 74, El Tabo'` (sin el «CONFIRMAR» de dirección); `index.html` → `<meta name="description">` con la nueva dirección. Se respeta la grafía «Pratt» (doble t) que muestra la insignia; si el local confirma que la calle se escribe de otro modo, basta cambiarla en `src/data/menu.js` y en la meta descripción.
- **Peso inicial:** HTML + CSS + JS ≈ 83 KB en claro / ≈ 22 KB gzip; insignia webp 90.644 bytes (88,5 KiB); iconos `favicon.svg` (958 B) + `header-doodles.svg` (2.236 B) + `icon-search.svg` (246 B); total ≈ 171 KiB en claro / ≈ 111 KiB con gzip (el `apple-touch-icon.png`, 82 KB, solo lo pide iOS al añadir a inicio). El presupuesto histórico de < 50 KB gzip queda superado por la insignia; ver AC-09.
- **Documentación:** `README.md` actualizado (dirección, árbol de `assets/`, tokens, verificación). `docs/` no se toca (notas históricas) y `qr/` no se toca.
- **Verificación (Chrome headless 159 vía CDP, `serve.ps1` en `http://localhost:8000`):** 320 / 375 / 768 / 1440 px sin scroll horizontal (`scrollWidth === clientWidth`), 0 errores de consola, 0 respuestas ≥ 400, 16 peticiones todas a `http://localhost:8000` (ninguna externa); `validateMenu(menu)` devuelve `[]`. Altura de cabecera 182 px (320), 199 px (375) y 357 px (768/1440); insignia 96 / 112,5 / 250 / 250 px, nítida y centrada sobre el halo. Capturas en `C:\Users\Alumno\AppData\Local\Temp\opencode\campito\shots\` (temporales, fuera del proyecto).

---

## 14. Actualización 29-12-2026 — bebida con sabor, colación de pollo asado y sabores de completos/AS

- **Agua con sabor:** el cuaderno dice «agua con sabor = 1700» (no «agua con gas»). `agua-con-gas` / «Agua con gas» → `agua-con-sabor` / «Agua con sabor» ($1.700); se elimina el «CONFIRMAR» correspondiente.
- **Colaciones:** la colación de pollo vuelve a ser **Pollo asado** (`colacion-pollo-asado`, «Colación con pollo asado, arroz, papas fritas y ensalada.»), como en el cartel «Colaciones caseras». El **pollo cocido desmenuzado** se conserva solo para el sándwich (`sandwich-pollo-cocido-desmenuzado`).
- **Sabores compartidos:** churrascos, sándwiches, completos y AS usan la misma descripción de sabor: italiano (palta, tomate y mayo), Barros Luco / queso (queso derretido), chacarero (tomate, poroto verde, mayo y ají opcional) y brasileño (palta y queso derretido). El **Dinámico** es el completo con todo: palta, tomate, mayo, chucrut y salsa americana; el **clásico** se describe como la versión tradicional (tomate, chucrut, salsa americana y mayo). Los completos champiñón, choclo, hot dog y papa frita mencionan su ingrediente principal sobre la base de pan de completo con vienesa.
- **Pendientes:** siguen marcados «CONFIRMAR» en `src/data/menu.js` el nombre «Luco Tocino», los ingredientes exactos de champiñón, choclo, hot dog, papa frita y clásico, y los tamaños de porciones. Los sabores compartidos se tomaron de las recetas tradicionales chilenas y de la indicación del local para el Dinámico; si el local usa otra combinación, basta editar las descripciones en `src/data/menu.js`.
- **Conteos sin cambios:** 10 categorías, 109 platillos, 3 destacados, 0 agotados, `allergenLegend: {}`; `validateMenu(menu) === []`.

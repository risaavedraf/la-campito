# Menú digital de La Campito

Carta digital de **solo consulta** de **La Campito** (Arturo Pratt 74, El Tabo), pensada para abrirse escaneando un código QR desde el celular en las mesas del restaurante. Está hecha con HTML, CSS y JavaScript puro (ES Modules), sin frameworks, sin `npm` y sin proceso de compilación: **no hay nada que instalar**.

Se publica en **Cloudflare Pages (plan gratuito)** arrastrando la carpeta tal cual (*Direct Upload*).

## Qué incluye

- **Carta actual de La Campito:** **10 categorías** y **109 platillos** en `src/data/menu.js` (ver el detalle en [La carta en números](#la-carta-en-números)). Hay **3 destacados** (`4 hamburguesas`, `La Campito` y `Chorrillana grande`), **0 agotados** y `allergenLegend: {}` (sin alérgenos declarados por ahora; el pie muestra una nota general).
- **Carga gradual:** se muestran **12 platillos** al entrar; el botón **«Cargar más»** suma otros 12 y **«Mostrar todo»** revela todos los resultados del filtro o la búsqueda actual. Si quedan pocos resultados o ya se muestran todos, los controles se ocultan. Al cambiar de categoría, buscar o pulsar «Ver todos», se vuelve a 12.
- **Buscador ligero:** ignora mayúsculas y acentos y busca por palabras (coincidencia desde el inicio de cada palabra) en el nombre, la descripción, la categoría y las etiquetas: «pino» devuelve solo las empanadas de pino y «sushi» reúne toda la sección. Lleva un ícono de lupa decorativo. Si no hay coincidencias muestra «Sin resultados» y el botón «Ver todos».
- **Navegación de categorías fija al hacer scroll:** botón «Todos» y una píldora por categoría; la activa se resalta en rojo con texto blanco. Al cambiar de categoría el listado se recoloca bajo la barra y el botón activo se centra en el carrusel.
- **Notas de categoría:** una categoría puede incluir una nota informativa (`note`). Por ejemplo, al filtrar **Colaciones** aparece destacada la nota «Todas las colaciones incluyen arroz, papas fritas y ensalada.». La nota solo se muestra cuando esa categoría es la activa (no en «Todos»).
- **Diseño renovado (actualización de diciembre de 2026; insignia del local añadida el 29-12-2026):** dirección más cálida y colorida, con cabecera *full-bleed* en degradado rojo→naranja presidida por la **insignia circular del local** (`assets/logo-la-campito.webp`, recorte webp con fondo transparente hecho a partir de la foto de `Menus/Primera Vista/`, sin fotos de stock ni imágenes generadas) y el patrón de garabatos vectoriales propios de comida; fondo crema, buscador blanco redondeado con lupa, categorías en píldoras, tarjetas blancas redondeadas con título oscuro en negrita y precio en rojo, nota de categoría destacada, paginación dentro de una tarjeta y pie oscuro cálido. Los colores y la tipografía se controlan desde `styles/tokens.css`.
- **Mobile-first y accesible:** **una sola columna** también en escritorio (máx. 680 px), sin fuentes externas ni scroll horizontal de 320 px a 1440 px, con HTML semántico, etiquetas ARIA, foco visible y contraste AA.
- **Datos separados de la interfaz:** `src/data/menu.js` es el único archivo que hay que tocar para cambiar la carta.
- **Validación de los datos en tiempo de ejecución** y tipado JSDoc sin instalar nada.
- **Documentación y hoja imprimible** para el código QR (`qr/`).

**Fuera de alcance:** pedidos, carrito, pagos, cuentas de usuario, backend ni base de datos.

---

## Estructura de carpetas

```text
proyecto/
├── index.html                 Shell de la página (carga estilos y src/main.js)
├── jsconfig.json              Configuración de tipos para el editor (checkJs + strict)
├── serve.ps1                  Servidor local con .NET (sin instalaciones)
├── plan.md                    Plan técnico, contratos e historial del proyecto
├── README.md                  Esta guía
├── assets/
│   ├── apple-touch-icon.png   Icono táctil de iOS (180 × 180 px): insignia sobre degradado de marca
│   ├── favicon.svg            Icono del sitio (renovado en el rediseño)
│   ├── header-food.svg        Ilustración vectorial anterior de la cabecera (sin uso actual; se conserva)
│   ├── header-doodles.svg     Ilustraciones vectoriales de apoyo de la cabecera (decorativas)
│   ├── icon-search.svg        Lupa decorativa del buscador
│   └── logo-la-campito.webp   Insignia/logo del local en la cabecera (560 × 560 px, fondo transparente)
├── docs/                      Notas internas de investigación y auditoría de diseño (la página no las usa)
├── Menus/                     Fotos de referencia de la carta del local (pizarras y carteles; la página no las muestra)
├── styles/
│   ├── tokens.css             Colores, degradados, tipografías, espacios y radios (personalización)
│   ├── base.css               Reset, tipografía base y accesibilidad
│   └── components.css         Estilos de la interfaz y diseño responsive
├── src/
│   ├── types.js               @typedef de dominio (solo tipos, no genera código)
│   ├── main.js                Ensamblaje, estado, filtrado, carga gradual y renderizado
│   ├── data/
│   │   └── menu.js            LA CARTA: restaurante, categorías, platillos y alérgenos
│   ├── ui/
│   │   ├── header.js          Cabecera con nombre, eslogan, insignia/logo y datos del restaurante
│   │   ├── search.js          Buscador de platillos con lupa decorativa
│   │   ├── categories.js      Botones de categorías y estado activo
│   │   ├── dishCard.js        Tarjeta de cada platillo
│   │   └── footer.js          Pie de página y leyenda de alérgenos
│   └── utils/
│       ├── format.js          Formateo de precios con Intl.NumberFormat y normalizeText()
│       └── validate.js        validateMenu(): comprueba la carta en runtime
└── qr/
    ├── README.md              Paso a paso para generar e imprimir el QR
    ├── imprimir.html          Hoja imprimible con el QR y la URL
    └── menu-qr.svg            Espacio reservado para el QR definitivo (se genera tras publicar)
```

Todas las rutas son **relativas** (`./styles/...`, `./src/...`, `./assets/...`), de modo que el sitio funciona igual en local que en la raíz de Cloudflare Pages.

> `header-doodles.svg` e `icon-search.svg` son ilustraciones vectoriales propias del rediseño y `favicon.svg` es el icono del sitio. `logo-la-campito.webp` es la insignia del local (recorte con fondo transparente de la foto `Menus/Primera Vista/WhatsApp Image 2026-12-28 at 20.52.07.jpeg`, que no se modifica) y `apple-touch-icon.png` es su versión cuadrada para iOS. `header-food.svg` fue la ilustración decorativa de la cabecera en el rediseño y ya no se referencia; se conserva por si se quiere recuperar. Si editas la cabecera o el buscador, mantenlos junto al resto en `assets/` para que el HTML y el CSS los encuentren.

---

## Cómo editar la carta

Abre **`src/data/menu.js`**. Es el **único archivo** que necesitas modificar para cambiar platos, descripciones, precios, disponibilidad, notas de categoría o datos del restaurante. Exporta un objeto `menu` con esta forma:

```js
// @ts-check
/** @type {import('../types.js').MenuData} */
export const menu = {
  restaurant: {
    name: 'La Campito',
    tagline: 'Comida al paso',
    currency: 'CLP',
    locale: 'es-CL',
    address: 'Arturo Pratt 74, El Tabo'
  },
  categories: [
    { id: 'promociones', label: 'Promociones' },
    {
      id: 'colaciones',
      label: 'Colaciones',
      note: 'Todas las colaciones incluyen arroz, papas fritas y ensalada.'
    },
    { id: 'hamburguesas', label: 'Hamburguesas' },
    { id: 'churrascos', label: 'Churrascos' },
    { id: 'sandwiches', label: 'Sándwiches' },
    { id: 'completos', label: 'Completos' },
    { id: 'empanadas', label: 'Empanadas' },
    { id: 'papas', label: 'Papas y picoteo' },
    { id: 'sushi', label: 'Sushi' },
    { id: 'bebidas', label: 'Bebidas' }
  ],
  dishes: [
    {
      id: 'hamburguesa-la-campito',
      name: 'La Campito',
      description: 'Hamburguesa de la casa con tomate, lechuga, champiñón y mayo.',
      price: 6200,
      category: 'hamburguesas',
      featured: true
    },
    {
      id: 'colacion-bistec',
      name: 'Bistec',
      description: 'Colación con bistec, arroz, papas fritas y ensalada.',
      price: 6900,
      category: 'colaciones'
    }
  ],
  allergenLegend: {}
};
```

- El **orden de `categories`** es el orden de las píldoras de navegación (después de «Todos»).
- El campo `note` de una categoría es opcional: si existe, se muestra como nota destacada encima de las tarjetas cuando esa categoría está activa y tiene resultados.
- Cada platillo debe apuntar a una categoría existente mediante `category`, y su `id` no puede repetirse.

### La carta en números

| Categoría | `id` | Platillos |
|---|---|---:|
| Promociones | `promociones` | 8 |
| Colaciones | `colaciones` | 5 |
| Hamburguesas | `hamburguesas` | 11 |
| Churrascos | `churrascos` | 8 |
| Sándwiches | `sandwiches` | 9 |
| Completos | `completos` | 11 |
| Empanadas | `empanadas` | 18 |
| Papas y picoteo | `papas` | 24 |
| Sushi | `sushi` | 3 |
| Bebidas | `bebidas` | 12 |
| **Total** | **10 categorías** | **109** |

- **Destacados (3):** `4 hamburguesas` (promoción), `La Campito` (hamburguesa) y `Chorrillana grande` (papas y picoteo).
- **Agotados:** 0.
- **Alérgenos declarados:** ninguno (`allergenLegend: {}`).
- **Notas de categoría:** solo `colaciones` tiene `note` actualmente.

### Forma de cada platillo (`Dish`)

| Campo | Tipo | Obligatorio | Detalle |
|---|---|---|---|
| `id` | `string` | Sí | Identificador único, sin repetirlo en otro platillo (por ejemplo `hamburguesa-chacarera`). |
| `name` | `string` | Sí | Nombre visible del platillo. |
| `description` | `string` | Sí | Descripción breve; no puede quedar vacía. |
| `price` | `number` | Sí | **Número**, sin símbolos de moneda ni separadores: `6200`. Se formatea automáticamente según `restaurant.locale` y `restaurant.currency` (con `es-CL` / `CLP`, `6200` se muestra como `$6.200`). Escribir `'6200'` o `'$6.200'` produce un error. |
| `category` | `string` | Sí | Debe coincidir **exactamente** con el `id` de una categoría de `categories` (p. ej. `'hamburguesas'` o `'colaciones'`). |
| `allergens` | `AllergenId[]` | No | Lista de alérgenos; cada clave debe existir en `allergenLegend`. |
| `tags` | `string[]` | No | Etiquetas libres, p. ej. `['vegano', 'picante', 'sin gluten']`; se muestran como texto separado por ` · ` en `.dish-card__meta` y también se incluyen en la búsqueda. |
| `image` | `string` | No | Ruta relativa a una **foto real del plato** (nunca de stock ni generada); se carga con `loading="lazy"` y proporción 16:9 reservada. Hoy no hay fotos de platos: en `assets/` la insignia del local (`logo-la-campito.webp`) y las ilustraciones vectoriales de la cabecera y del buscador no son fotos de platos, y las imágenes de `Menus/` son pizarras y carteles de precios. |
| `available` | `boolean` | No | `false` marca el platillo como «Agotado» (con insignia y fondo atenuado legible). Hoy todos los platillos están disponibles. |
| `featured` | `boolean` | No | `true` muestra «Destacado» como texto tipográfico en acento dentro de la línea de metadatos (no es una insignia). La insignia se reserva para «Agotado». |

### Forma de cada categoría (`Category`)

`{ id: string, label: string, icon?: string, note?: string }`

| Campo | Tipo | Obligatorio | Detalle |
|---|---|---|---|
| `id` | `string` | Sí | Identificador único que usan los platillos en `dish.category` (p. ej. `'colaciones'`, `'sushi'`). |
| `label` | `string` | Sí | Texto visible de la píldora de navegación (p. ej. `'Colaciones'`, `'Sushi'`). |
| `icon` | `string` | No | Campo opcional conservado por compatibilidad; la navegación **no lo muestra** (la carta no usa emojis). |
| `note` | `string` | No | Nota informativa de la categoría. Si se indica, se muestra como párrafo destacado (`.category-note`) encima de las tarjetas cuando esa categoría es la activa y tiene resultados; no aparece en «Todos». Si está presente debe ser texto (`validateMenu()` avisa si no lo es). |

`id` y `label` deben ser únicos. Ejemplo real: la categoría `colaciones` incluye `note: 'Todas las colaciones incluyen arroz, papas fritas y ensalada.'`, que se ve al filtrar **Colaciones**.

### `allergenLegend`

Es un mapa `clave -> texto legible` (por ejemplo `gluten: 'Gluten'`). Las claves válidas son los identificadores de alérgeno (`gluten`, `lactosa`, `huevo`, `frutos_secos`, `soja`, `pescado`, `marisco`, `sesamo`, `apio`, `mostaza`, `sulfitos`). La leyenda se muestra al pie de la página (`.allergen-legend`) y se usa para escribir en cada tarjeta `<p class="dish-card__allergens">` el texto «Alérgenos: …» en texto legible, nunca solo por color; si usas un alérgeno en un platillo, añádelo aquí.

Hoy puede quedar vacío (`{}`) porque no se declaran alérgenos: en ese caso el pie muestra una nota general de alérgenos (`.allergen-legend__note`) en lugar de la lista. Los alérgenos de cada platillo se añadirán cuando el local los confirme.

> Si cometes un error (precio como texto, categoría inexistente, `id` duplicado, campo obligatorio vacío, `note` que no sea texto), la página sigue abriendo pero `validateMenu()` muestra el detalle en la consola del navegador y un aviso no bloqueante en la página.

---

## Carga gradual, búsqueda y notas de categoría

El comportamiento está en `src/main.js` y `src/ui/search.js`:

- **Tamaño de página:** la constante `PAGE_SIZE` (al inicio de `src/main.js`) vale **12**. Cámbiala si quieres mostrar más o menos platillos por tanda.
- **«Cargar más»:** añade 12 platillos más a los visibles (12 → 24 → 36…).
- **«Mostrar todo»:** revela de una vez todos los resultados del filtro o la búsqueda actual.
- **Controles de paginación:** viven en una tarjeta (`.menu-pagination`) debajo del listado, con el texto «Mostrando X de Y platillos» y los botones **«Cargar más»** (principal) y **«Mostrar todo»** (secundario). Si no quedan platillos por revelar, la tarjeta se oculta. Por eso categorías con 12 resultados o menos (Promociones, Colaciones, Hamburguesas, Churrascos, Sándwiches, Completos, Bebidas y Sushi) no muestran paginación; Empanadas (18) y Papas y picoteo (24) sí.
- **Reinicio:** al cambiar de categoría, al escribir en el buscador y al pulsar «Ver todos» (del estado vacío) se vuelve a mostrar un máximo de 12.
- **Anuncio accesible:** el contador oculto con `role="status"` y `aria-live="polite"` anuncia «Mostrando X de Y platillos» cuando hay más por cargar, o «N platillo(s)» cuando ya se muestran todos.
- **Búsqueda:** `normalizeText()` (en `src/utils/format.js`) pasa el texto a minúsculas, quita acentos y espacios sobrantes. El índice precalcula las palabras de cada platillo a partir de su nombre, descripción, etiqueta de categoría y etiquetas libres, y la consulta exige que cada palabra escrita sea el inicio de alguna palabra del índice. Así «pino» no coincide con «champiñón» y «sushi» o «colaciones» incluyen toda la categoría. El buscador incluye una lupa decorativa (`.search-box__icon`, `aria-hidden="true"`).
- **Sin resultados:** aparece «Sin resultados» y el botón «Ver todos» (`.empty-state__action`), que restablece la categoría a «Todos», limpia el buscador y vuelve a 12 visibles.
- **Nota de categoría:** si la categoría activa tiene `note` y hay resultados, se inserta `<p class="category-note">` antes de las tarjetas. No se muestra en «Todos» ni cuando no hay resultados.

---

## Cómo cambiar colores y tipografía

Abre **`styles/tokens.css`**. Es la **fuente de verdad** del diseño: todas las variables están en `:root` y el resto de los CSS las consume, así que cambiando esos valores se actualiza toda la interfaz de una vez sin tocar `base.css` ni `components.css`.

- **Colores:** `--color-bg` (fondo general crema), `--color-surface` (tarjetas y buscador blancos), `--color-surface-muted` (superficie de platillos agotados), `--color-text` (texto principal oscuro), `--color-muted` (descripciones y metadatos), `--color-accent` (rojo de marca: precios, botón activo, acentos), `--color-accent-contrast` (texto sobre el acento), `--color-border` (bordes y divisores). Los tonos del degradado de la cabecera (rojo→naranja) y del pie oscuro cálido están definidos como tokens en el mismo archivo; consúltalo antes de cambiarlos.
- **Tipografía:** `--font-sans` y `--font-display`. Por defecto se usan fuentes del sistema, sin descargas externas; si cambias la familia, mantén las alternativas genéricas (`sans-serif`, `serif`).
- **Forma, sombras y ritmo:** `--radius-xs` … `--radius-xl` y `--radius-pill` (detalles, controles, notas, buscador, tarjetas y píldoras), `--shadow-search`, `--shadow-card`, `--shadow-pill-active`, `--shadow-cta`, `--space-1` … `--space-6`, `--card-padding`, `--card-gap`, `--content-width` (680 px, ancho de la columna de carta), `--header-height`, `--category-nav-height` (66 px), `--header-art-width-mobile` y `--header-art-width-desktop` (ancho de la insignia en la cabecera) y `--header-glow` (halo naranja tras la insignia).
- **Movimiento:** `--ease-out` y `--duration-fast`; `prefers-reduced-motion` desactiva transiciones y desplazamientos suaves.

Recomendaciones al personalizar:

- Mantén el contraste de `--color-text`, `--color-muted` y `--color-accent` frente a sus fondos (≥ 4,5:1 para texto normal; ≥ 3:1 para texto grande y controles) y comprueba también el texto blanco sobre el degradado de la cabecera y el texto claro sobre el pie oscuro.
- Si cambias `--color-accent`, revisa que `--color-accent-contrast` siga siendo legible sobre él (la píldora activa usa texto blanco sobre rojo).
- Las ilustraciones decorativas de `assets/` son SVG propios; si quieres recolorearlas, edítalas directamente o sustitúyelas por otros SVG de la misma temática. La insignia de la cabecera (`logo-la-campito.webp`) puede sustituirse por otra imagen cuadrada con fondo transparente: conserva la proporción 1:1 y actualiza `width`/`height` en `src/ui/header.js` si cambia de tamaño.
- El diseño es *mobile-first*: la base cubre pantallas estrechas (desde 320 px) y la carta se mantiene en **una sola columna** (máx. 680 px) en todos los anchos.

---

## Seguridad de tipos sin instalar nada

- Todos los archivos `.js` empiezan con `// @ts-check` y usan JSDoc (`@typedef`, `@param`, `@returns`, `@type`). `src/types.js` define los tipos del dominio (incluido `note?: string` en `Category`) y no genera código en runtime.
- `jsconfig.json` activa `checkJs: true` y `strict: true`, por lo que un editor como VS Code marca errores y ofrece autocompletado **sin instalar TypeScript ni paquetes**.
- Además, `src/utils/validate.js` ejecuta `validateMenu(menu)` al cargar la página y reporta en consola cualquier problema de datos (precios no numéricos, categorías inexistentes, IDs duplicados, campos obligatorios faltantes o `note` que no sea texto), incluso si editas la carta sin editor.

---

## Verlo en local

Desde la carpeta del proyecto, abre PowerShell y ejecuta:

```powershell
powershell -ExecutionPolicy Bypass -File .\serve.ps1
```

Luego abre **http://localhost:8000** en el navegador. El servidor usa únicamente .NET (incluido en Windows), así que no requiere instalaciones. Para detenerlo, pulsa `Ctrl+C` en la terminal.

> **Importante sobre `file://`:** los ES Modules (`<script type="module">`) no funcionan si abres `index.html` con doble clic desde el explorador de archivos; el navegador bloquea los módulos por seguridad. Usa siempre `serve.ps1` en local o revisa directamente la versión publicada en Cloudflare Pages.

---

## Verificación antes de publicar

Comprueba en local (o en la URL de Pages) antes de dar por buena una actualización:

1. **Datos:** la consola no muestra errores de `validateMenu` (equivale a `validateMenu(menu)` → `[]`). En `src/data/menu.js` debe haber 10 categorías y 109 platillos; los conteos por categoría deben coincidir con la tabla de [La carta en números](#la-carta-en-números).
2. **Carga gradual:** con «Todos» se ven 12 tarjetas y la tarjeta de paginación dice «Mostrando 12 de 109 platillos». «Cargar más» lleva a 24; «Mostrar todo» muestra 109 y oculta los controles. Al cambiar de categoría o escribir en el buscador se vuelve a 12.
3. **Categorías y notas:** «Colaciones» muestra 5 platillos (sin paginación) y la nota «Todas las colaciones incluyen arroz, papas fritas y ensalada.» encima de las tarjetas. En «Todos» esa nota no aparece. «Empanadas» (18) y «Papas y picoteo» (24) muestran paginación; el resto de las categorías no.
4. **Búsqueda:** `pino` encuentra solo «Pino» y «Pino merkén»; `cafe` encuentra «Té o café» y «3 sopaipillas + té o café»; `sushi` encuentra Hand roll, Sushi burger y Salsa extra; una búsqueda inexistente muestra «Sin resultados» y «Ver todos» restablece la carta completa (12 visibles). La lupa del buscador se ve y no se anuncia a lectores de pantalla.
5. **Accesibilidad y responsive:** navegación con teclado (buscador, píldoras, «Cargar más», «Mostrar todo», «Ver todos»), foco visible, `aria-pressed` en la píldora activa y sin scroll horizontal en 320, 375, 768 y 1440 px. La insignia del local se ve nítida y bien encuadrada en la cabecera, y el chip muestra la dirección «Arturo Pratt 74, El Tabo».
6. **Despliegue:** la página carga sin peticiones externas ni errores 404 de `assets/` (incluidos `logo-la-campito.webp`, `apple-touch-icon.png`, `favicon.svg`, `header-doodles.svg` e `icon-search.svg`).

---

## Publicar en Cloudflare Pages (Direct Upload)

No hay build command ni directorio de salida: se sube la carpeta tal cual.

1. Entra en el [Dashboard de Cloudflare](https://dash.cloudflare.com/) → **Workers & Pages**.
2. Pulsa **Create** → **Pages** → **Direct Upload**.
3. Escribe el nombre del proyecto (por ejemplo `mi-restaurante-menu`).
4. **Arrastra la carpeta completa del proyecto** al recuadro de subida (o selecciónala con *Browse*).
5. Deja **Build command** y **Build output directory** vacíos (no se usan).
6. Pulsa **Deploy** y espera unos segundos.
7. Cloudflare te dará la URL definitiva: **`https://<proyecto>.pages.dev`** (p. ej. `https://mi-restaurante-menu.pages.dev`). Ábrela desde el celular y comprueba que se vea bien.

---

## Generar e imprimir el código QR

Una vez publicado y confirmada la URL definitiva:

1. Genera el QR apuntando a `https://<proyecto>.pages.dev` con una herramienta web gratuita, en formato SVG, y guárdalo como `qr/menu-qr.svg`.
2. Reemplaza `MENU_URL` en `qr/imprimir.html` por esa misma URL.
3. Abre `qr/imprimir.html` en el navegador e imprime la hoja.

El paso a paso completo está en **[qr/README.md](./qr/README.md)**.

> ⚠️ **No imprimas el QR hasta tener la URL definitiva.** Un QR apuntando a `TU-PROYECTO.pages.dev` o a una URL provisional no abrirá tu menú.

> ℹ️ **El rediseño no cambia el QR:** la actualización de contenido y diseño se sube al mismo proyecto de Cloudflare Pages, así que la URL de producción y los QR ya impresos siguen siendo válidos. `qr/README.md`, `qr/imprimir.html` y `qr/menu-qr.svg` no se modifican por esta actualización.

---

## Actualizar precios y platillos en el futuro

1. Edita `src/data/menu.js` (y `styles/tokens.css` si cambias la marca).
2. Compruébalo en local con `serve.ps1` y repasa la [Verificación antes de publicar](#verificación-antes-de-publicar).
3. Vuelve a arrastrar **la misma carpeta al MISMO proyecto** de Cloudflare Pages (*Direct Upload* → nuevo deploy).

La URL `https://<proyecto>.pages.dev` **no cambia**, así que **no hace falta regenerar ni reimprimir los QR** ya colocados en las mesas: los clientes siempre verán la carta más reciente. Solo tendrías que reimprimir si cambias de proyecto, de dominio o el QR apuntaba a una URL incorrecta.

---

## Extensiones futuras

La separación entre datos (`src/data/`), utilidades (`src/utils/`) e interfaz (`src/ui/`) deja la puerta abierta a:

- **Pedidos por WhatsApp:** botón por platillo o resumen del pedido con un enlace `wa.me` pre rellenado.
- **Carrito:** estado en el navegador (`localStorage`) sin backend.
- **PWA offline:** service worker + manifiesto para abrir la carta sin conexión o instalarla como app.
- **Bilingüe (es/en):** añadir campos traducidos en `src/data/menu.js` y un selector de idioma.
- **Edición externa:** pasar la carta a un JSON/API o CMS sin cambiar los componentes de UI.

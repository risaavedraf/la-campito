# Cómo generar e imprimir el código QR

Este proceso se hace **una sola vez, después de publicar el sitio**, y **no requiere instalar nada**: solo un navegador web.

## 1. Copia la URL definitiva

Publica la carpeta del proyecto en Cloudflare Pages siguiendo la guía del [README principal](../README.md) y copia la URL que te entrega Cloudflare:

```text
https://<proyecto>.pages.dev
```

Por ejemplo: `https://mi-restaurante-menu.pages.dev`.

Ábrela en el celular (con datos o WiFi, no en localhost) y confirma que el menú carga correctamente antes de continuar.

## 2. Genera el QR gratis en formato SVG

Usa cualquier generador web gratuito, por ejemplo:

- [https://goqr.me](https://goqr.me) → *URL* → pega la URL → descarga en formato **SVG**.
- [https://www.qr-code-generator.com](https://www.qr-code-generator.com) → pega la URL → **Free SVG** / descargar **SVG**.

Pega la URL definitiva **exactamente**, sin espacios ni cambios (incluido `https://`). Elige **SVG** para que el código se imprima nítido a cualquier tamaño, sin pixelarse.

## 3. Guarda el archivo como `qr/menu-qr.svg`

Renombra el SVG descargado a `menu-qr.svg` y colócalo dentro de la carpeta `qr/` del proyecto:

```text
qr/menu-qr.svg
```

Si conservas el archivo en el proyecto, podrás reimprimir la hoja en cualquier momento sin volver a generar el QR.

## 4. Reemplaza `MENU_URL` en `qr/imprimir.html`

Abre `qr/imprimir.html` con un editor de texto y busca esta línea al final del archivo:

```js
const MENU_URL = 'https://TU-PROYECTO.pages.dev';
```

Sustituye `https://TU-PROYECTO.pages.dev` por **la misma URL** del paso 1:

```js
const MENU_URL = 'https://mi-restaurante-menu.pages.dev';
```

Ese valor actualiza automáticamente el texto visible y el enlace de la hoja imprimible.

## 5. Abre, imprime y coloca el QR

1. Abre `qr/imprimir.html` en el navegador (doble clic funciona aquí, es HTML autocontenido sin módulos).
2. Comprueba que se vea el QR, el texto «Escanea el código QR para ver el menú» y la URL correcta.
   - Si aparece el aviso *«Genera qr/menu-qr.svg siguiendo qr/README.md»*, falta el archivo del paso 3 o no está en `qr/`.
3. Elige arriba **Códigos por hoja: 2 o 3** según cuántas tarjetas quieras por hoja A4 (con 3, las tarjetas son algo más pequeñas; con 2, más grandes). La hoja está diseñada para que todas quepan en **una sola página**.
4. Pulsa **Ctrl+P** (o *Imprimir*). En los ajustes de impresión deja márgenes predeterminados o reducidos y escala al 100 %. Si quieres una hoja más limpia, desmarca *Encabezados y pies de página* para que no salgan la fecha ni la ruta del archivo.
4. Coloca el impreso en las mesas, junto a la caja o en la ventana, a una altura cómoda para apuntar con el celular. Haz una prueba escaneándolo con dos teléfonos distintos.

## ⚠️ Advertencia importante

- **NO imprimas hasta tener la URL definitiva.** Mientras uses `TU-PROYECTO.pages.dev` o una URL de prueba, el QR no abrirá tu menú y habrá que reimprimir todas las hojas.
- **Actualizar la carta no cambia el QR:** editar `src/data/menu.js` y volver a subir al **mismo proyecto** de Cloudflare Pages mantiene la URL `https://<proyecto>.pages.dev`, por lo que los QR impresos siguen funcionando y siempre muestran la carta más reciente.
- **Cambiar de proyecto o de dominio sí obliga a reimprimir:** si creas otro proyecto de Cloudflare Pages o más adelante conectas un dominio propio y dejas de usar el anterior, la URL cambia; en ese caso debes regenerar `qr/menu-qr.svg`, actualizar `MENU_URL` e imprimir de nuevo.

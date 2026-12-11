# Gamma Lab

Sitio del estudio: hero con el logo hecho de partículas, un túnel 3D para recorrer
los proyectos (en teléfono, una baraja que se desliza con el dedo), una terminal
que funciona y contacto. React + Vite + TypeScript,
sin base de datos.

## Comandos

```bash
npm install     # dependencias
npm run dev     # desarrollo en http://localhost:5173
npm run build   # comprueba tipos y genera /dist
npm start       # sirve /dist (lo que usa Railway)
```

## Dónde se edita cada cosa

| Qué | Archivo |
| --- | --- |
| Proyectos (nombre, enlace, textos, etiquetas) | `src/data/projects.json` |
| Correo, WhatsApp, GitHub, Instagram, stack y archivos del CV | `src/data/site.ts` |
| Contenido del CV (español e inglés) | `scripts/cv/content.mjs` |
| Textos de la web en español e inglés | `src/data/copy.ts` |
| Colores y tipografías | primeras líneas de `src/styles.css` |

### Añadir un proyecto

Copia un bloque de `src/data/projects.json` y cambia sus datos. El `slug` debe ser
único, en minúsculas y con guiones: también es el nombre de sus capturas.

**Proyecto sin enlace público** (StayNow, NuHealth): deja `"url": ""`. La web lo
muestra como «Demo privada», sin botón de visitar ni vista en vivo, y la acción de
capturas lo salta. Sus imágenes se copian a mano en `src/shots` con estos nombres
(WebP, JPG o PNG):

| Archivo | Para qué | Tamaño sugerido |
| --- | --- | --- |
| `slug.webp` | ventana del túnel | 1440 × 900 |
| `slug-full.webp` | ficha, escritorio (página entera) | 1440 de ancho |
| `slug-mobile.webp` | ficha, móvil (página entera) | 390 de ancho |
| `slug-phone.webp` | baraja del teléfono | 390 × 700 |

## CV

El botón «CV» (barra superior, menú del teléfono, contacto y la terminal) descarga
`public/cv/Jorge-Torres-CV-ES.pdf` o `-EN.pdf`. Para cambiar el contenido edita
`scripts/cv/content.mjs` y vuelve a generarlos (necesita Google Chrome instalado):

```bash
npm run cv
```

## Capturas de las webs

Cada proyecto muestra una captura real de su web. Mientras no exista, la página
dibuja una portada generada con el nombre del proyecto.

**Desde GitHub (sin instalar nada):** pestaña *Actions* → *Capturas de proyectos* →
*Run workflow*. Al terminar hace commit de las imágenes en `src/shots` y Railway
vuelve a desplegar.

**Desde tu PC:**

```bash
npm install --no-save playwright sharp
npx playwright install chromium
npm run shots                 # todos
npm run shots -- potted faded # solo esos slugs
```

Opciones por proyecto en `projects.json`, para casos difíciles:

- `"shotClicks": ["text=Yes"]`: botones o casillas que hay que pulsar, en orden, antes de capturar.
- `"shotGate": "hide"`: en vez de pulsar el aviso de entrada, lo oculta.
- `"shotSkip": true`: no capturar ese proyecto (se muestra la portada generada).

## Despliegue en Railway

Proyecto nuevo → *Deploy from GitHub repo* → este repositorio. `railway.json` ya
define el build (`npm run build`) y el arranque (`npm run start`). No necesita
variables de entorno ni base de datos.

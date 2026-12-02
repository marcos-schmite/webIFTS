# Sitio del IFTS N.º 19

Sitio web del Instituto de Formación Técnica Superior N.º 19 (CABA), hecho con React, Vite y Material UI.

## Cómo correrlo

```bash
npm install
npm run dev      # servidor local
npm run build    # genera dist/
npm run lint
```

El sitio se publica en Netlify. La configuración de build está en `netlify.toml`.

## SEO

`npm run build` compila con Vite y después corre `scripts/seo.mjs`, que genera en `dist/`:

- Un HTML por página (`docentes.html`, `oferta-academica/analisis-de-sistemas.html`…) con su título, descripción, dirección canónica, datos estructurados (schema.org) y el texto principal, para que Google lo lea sin ejecutar JavaScript.
- `404.html`, que se sirve con código 404 para las direcciones que no existen.
- `sitemap.xml` y `robots.txt`.
- `_redirects`: redirecciones permanentes desde las direcciones del sitio anterior (`/sitio/*.php`) y desde `webifts.netlify.app` al dominio propio, y la regla de cada página.

El nombre que Google muestra arriba de cada resultado sale de `NOMBRE_SITIO` (`IFTS 19`), que se usa en los títulos, en `og:site_name` y en los datos estructurados del inicio. El ícono de la pestaña es `public/favicon.ico`, el "19" original del sitio anterior (32 px). Como Google solo muestra en los resultados íconos de 48 px o múltiplos de 48, también está `public/img/icono-19-192.png`, el mismo ícono ampliado píxel por píxel.

Los títulos y descripciones de cada página están en `src/data/seo.js`. Si se agrega una ruta nueva, hay que sumarla ahí; si no, responde como página no encontrada. La dirección pública del sitio la toma de la variable `URL` que define Netlify al compilar.

Para posicionarse, además del sitio en sí, conviene:

1. Apuntar el dominio del instituto a este sitio (hecho): las redirecciones 301 trasladan el posicionamiento que ya tienen las direcciones viejas.
2. Dar de alta el dominio `ifts19.edu.ar` en Google Search Console (se verifica con un registro TXT en el Editor de zona del cPanel), enviar `sitemap.xml` y, en "Inspección de URLs", pedir la indexación del inicio: así Google reemplaza antes el título y el ícono del sitio anterior.
3. Crear o reclamar el Perfil de Empresa de Google del instituto, con la misma dirección y el mismo teléfono que figuran en el sitio.
4. Pedir que los enlaces oficiales (Agencia, AMET, redes) apunten a este sitio.

## Dónde actualizar el contenido

Todo el contenido está en `src/data/`:

| Qué cambia | Archivo |
| --- | --- |
| Horarios de cada cuatrimestre (`PERIODO_HORARIOS`, `FIN_HORARIOS` y `DIVISIONES`); después de `FIN_HORARIOS` la grilla se oculta sola | `horarios.js` |
| Fechas del preingreso (los estados se calculan solos) | `ingreso.js` |
| Autoridades y docentes | `docentes.js` |
| Plan de estudios y textos de las carreras | `carreras.js` |
| Contacto, enlaces, PDF, constancias y menú | `sitio.js` |

Todos los archivos viven dentro del sitio, en `public/`, así que no dependen de ningún otro servidor:

| Carpeta | Contenido |
| --- | --- |
| `public/img/` | Logo, fotos de las carreras y guía visual del ingreso (WebP) |
| `public/docs/` | Horarios, planes de estudio y constancias |
| `public/docs/mesas/` | Mesas de exámenes del turno vigente |
| `public/video/` | Video de presentación, comprimido para la web |

Para reemplazar un archivo, copiá el nuevo en su carpeta y actualizá la ruta en `sitio.js`. Si mantenés el mismo nombre, no hace falta tocar el código.

Para convertir una imagen a WebP liviano: `ffmpeg -i foto.jpg -vf "scale='min(1280,iw)':-2" -c:v libwebp -quality 80 foto.webp`.

Las fotos de la **Galería** del inicio están en `public/galeria/` y sus descripciones en `src/data/galeria.js`. Son fotos de stock con licencia CC0 o de dominio público.

## Docentes y autoridades

La página **Docentes** lee la [planilla de docentes](https://docs.google.com/spreadsheets/d/15qDfjfh1fJRIILZjlnYw7zpFbQkZ2EUm7bcJ6UJ6aUk/edit) cada vez que alguien la abre: lo que cambies ahí aparece en el sitio sin tocar el código (Google puede tardar unos minutos en publicar el cambio). Para que funcione, la planilla tiene que estar compartida como "Cualquier persona con el enlace puede ver" y mantener este formato:

- **Fila 1:** títulos. La columna que dice "HIGIENE" tiene los docentes de Higiene y Seguridad; la que dice "SISTEMAS", los de Análisis de Sistemas; la otra, las autoridades.
- **Columna de autoridades:** cada cargo en MAYÚSCULAS y sin coma (por ejemplo, `BEDELES`), seguido de las personas que lo ocupan, una por fila.
- **Nombres:** como `Apellido, Nombre`. Si el apellido está en mayúsculas, el sitio lo muestra con mayúscula inicial.

El buscador del sitio también lee la planilla. Si la planilla no responde, los dos usan la copia de respaldo de `src/data/docentes.js`.

## Cómo sumar fotos de actividades

La página **Actividades** (`/actividades`) muestra las salidas, talleres y proyectos de los estudiantes.

1. Copiá las fotos en `public/actividades/<nombre-de-la-actividad>/`. Conviene que sean WebP o JPG de unos 1280 px de ancho, para que carguen rápido.
2. En `src/data/actividades.js`, agregá un bloque al principio de la lista con el título, la fecha, la carrera, una descripción breve y la lista de fotos.
3. Subí los cambios a `main`: Netlify publica solo.

Las fotos y descripciones actuales son de ejemplo y hay que reemplazarlas.

Para mostrar el logo de AMET en el inicio, copiá el archivo en `public/` y poné su ruta en `AMET.logo`, en `src/data/sitio.js`.

## Modo claro y oscuro

Por defecto sigue la preferencia del sistema; el botón del encabezado la cambia y queda guardada. Los colores están en `src/theme.js`.

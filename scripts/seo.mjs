// Se ejecuta después de `vite build` (ver package.json). Para que buscadores y redes lean cada
// página sin ejecutar JavaScript, genera un HTML por ruta con su título, descripción, dirección
// canónica, datos estructurados y el texto principal. También genera 404.html, sitemap.xml,
// robots.txt y _redirects (Netlify).
//
// La dirección pública del sitio sale de la variable URL, que Netlify define al compilar,
// o de SITIO_URL si se compila en otro lado. Sin ella no se escriben direcciones absolutas
// (canónica y sitemap), pero el resto se genera igual.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ACTIVIDADES } from '../src/data/actividades.js';
import { CARRERAS, CURSADA, LISTA_CARRERAS } from '../src/data/carreras.js';
import { AUTORIDADES, CUERPO_DOCENTE } from '../src/data/docentes.js';
import { CICLO_INGRESO, ETAPAS_INGRESO, textoFechas } from '../src/data/ingreso.js';
import {
  datosCurso,
  datosMigas,
  datosOrganizacion,
  datosSitioWeb,
  NOMBRE_SITIO,
  PAGINAS_SEO,
  REDIRECCIONES_SITIO_ANTERIOR,
  SEO_404,
  tituloDocumento,
} from '../src/data/seo.js';
import { ARCHIVOS, CONTACTO, ENLACES, INSTITUTO, RUTAS } from '../src/data/sitio.js';

const DIST = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const BASE = (process.env.URL || process.env.SITIO_URL || '').replace(/\/+$/, '');
const PLANTILLA = readFileSync(join(DIST, 'index.html'), 'utf8');

const esc = (texto) =>
  String(texto).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const enlace = (ruta, texto) => `<a href="${ruta}">${esc(texto)}</a>`;
const lista = (items) => `<ul>${items.map((item) => `<li>${item}</li>`).join('')}</ul>`;
const jsonLd = (datos) => `<script type="application/ld+json">${JSON.stringify(datos).replace(/</g, '\\u003c')}</script>`;

// ---------------------------------------------------------------------------
// Texto principal de cada página (React lo reemplaza al cargar).

function contenidoCarrera(carrera) {
  return [
    `<p>${esc(carrera.finalidad)}</p>`,
    `<p>Duración: ${esc(carrera.duracion)} · ${carrera.horas} horas · ${esc(CURSADA.dias)}, ${esc(CURSADA.horario)} · Título oficial.</p>`,
    '<h2>Plan de estudios</h2>',
    ...carrera.plan.map(({ titulo, materias }) => `<h3>${esc(titulo)}</h3>${lista(materias.map((m) => esc(m.nombre)))}`),
  ].join('');
}

const listaCarreras = () => lista(LISTA_CARRERAS.map((c) => `${enlace(c.ruta, c.titulo)}: ${esc(c.resumen)}`));

const EXTRAS = {
  [RUTAS.inicio]: () =>
    `<h2>Tecnicaturas superiores gratuitas y con título oficial</h2>${listaCarreras()}<p>${enlace(RUTAS.preingreso, `Ingreso ${CICLO_INGRESO}: fechas y pasos`)}</p>`,
  [RUTAS.oferta]: () =>
    `${lista([`Modalidad: ${esc(CURSADA.modalidad)}`, `Días: ${esc(CURSADA.dias)}`, `Horario: ${esc(CURSADA.horario)}`, `Requisito: ${esc(CURSADA.requisito)}`])}${listaCarreras()}`,
  [RUTAS.sistemas]: () => contenidoCarrera(CARRERAS.sistemas),
  [RUTAS.higiene]: () => contenidoCarrera(CARRERAS.higiene),
  [RUTAS.preingreso]: () =>
    `<ol>${ETAPAS_INGRESO.map((e) => `<li><strong>${esc(e.titulo)}</strong> (${esc(textoFechas(e))}). ${esc(e.detalle)}</li>`).join('')}</ol>` +
    `<h2>Después de preinscribirte</h2>${lista([
      enlace(ENLACES.legajoDigital, 'Legajo digital (formulario)'),
      enlace(ENLACES.turnero, 'Turnero (formulario)'),
      enlace(ARCHIVOS.fichaInscripcion, 'Ficha de inscripción (PDF): imprimir, completar y firmar'),
      enlace(ENLACES.cursoPreingreso, 'Curso de preingreso y examen (aula virtual de la Ciudad)'),
    ])}`,
  [RUTAS.docentes]: () =>
    `<h2>Autoridades y equipo</h2>${lista(AUTORIDADES.map((a) => `${esc(a.cargo)}: ${esc(a.personas.join('; '))}`))}` +
    `<h2>Cuerpo docente</h2>${lista(CUERPO_DOCENTE.map((d) => `${esc(d.nombre)} (${d.carreras.map((id) => esc(CARRERAS[id].nombreCorto)).join(' y ')})`))}`,
  [RUTAS.actividades]: () => lista(ACTIVIDADES.map((a) => `<strong>${esc(a.titulo)}</strong>: ${esc(a.descripcion)}`)),
  [RUTAS.contacto]: () =>
    lista([esc(CONTACTO.direccion), esc(CONTACTO.telefono), `<a href="mailto:${CONTACTO.email}">${esc(CONTACTO.email)}</a>`, `<a href="${CONTACTO.instagram}">Instagram ${esc(CONTACTO.instagramUsuario)}</a>`]),
};

const NAVEGACION = `<nav aria-label="Secciones">${lista(PAGINAS_SEO.map((p) => enlace(p.ruta, p.h1)))}</nav>`;
const PIE = `<footer><p>${esc(INSTITUTO.nombreCompleto)} · ${esc(CONTACTO.direccion)} · ${esc(CONTACTO.telefono)} · ${esc(CONTACTO.email)}</p></footer>`;

function cuerpo({ ruta, h1, descripcion }) {
  const extra = EXTRAS[ruta]?.() ?? '';
  return `<div class="pre"><header><a href="/"><strong>${esc(NOMBRE_SITIO)}</strong></a></header><main><h1>${esc(h1)}</h1><p>${esc(descripcion)}</p>${extra}</main>${NAVEGACION}${PIE}</div>`;
}

// ---------------------------------------------------------------------------
// Armado de cada HTML a partir del index.html compilado.

// Si el patrón tiene dos grupos (lo que va antes y después del valor), los conserva;
// si no tiene grupos, reemplaza la coincidencia entera.
function reemplazar(html, patron, valor) {
  if (!patron.test(html)) throw new Error(`scripts/seo.mjs: no se encontró ${patron} en dist/index.html`);
  return html.replace(patron, (...argumentos) => {
    const [antes = '', despues = ''] = argumentos.slice(1, -2);
    return `${antes}${valor}${despues}`;
  });
}

// Cada HTML generado tiene que tener un solo documento, un solo título y un solo contenedor.
function verificar(archivo, html) {
  const contar = (patron) => (html.match(patron) ?? []).length;
  const problemas = [
    contar(/<!doctype html>/gi) !== 1 && 'doctype',
    contar(/<title>/g) !== 1 && 'title',
    contar(/<div id="root">/g) !== 1 && 'root',
    contar(/<meta\s+name="description"/g) !== 1 && 'description',
  ].filter(Boolean);
  if (problemas.length) throw new Error(`scripts/seo.mjs: ${archivo} quedó mal (${problemas.join(', ')})`);
}

function generarHtml({ titulo, descripcion, contenido, indexar, ruta, datos }) {
  let html = PLANTILLA;
  html = reemplazar(html, /<title>[\s\S]*?<\/title>/, `<title>${esc(titulo)}</title>`);
  html = reemplazar(html, /(<meta\s+name="description"\s+content=")[^"]*(")/, esc(descripcion));
  html = reemplazar(html, /(<meta\s+property="og:title"\s+content=")[^"]*(")/, esc(titulo));
  html = reemplazar(html, /(<meta\s+property="og:description"\s+content=")[^"]*(")/, esc(descripcion));
  html = reemplazar(html, /(<meta\s+property="og:site_name"\s+content=")[^"]*(")/, esc(NOMBRE_SITIO));
  html = reemplazar(html, /(<meta\s+property="og:image"\s+content=")[^"]*(")/, `${BASE}/img/logo-ifts-512.png`);
  html = reemplazar(html, /<div id="root"><\/div>/, `<div id="root">${contenido}</div>`);

  const cabecera = [
    `<meta name="robots" content="${indexar ? 'index, follow' : 'noindex'}" />`,
    ...(indexar && BASE ? [`<link rel="canonical" href="${BASE}${ruta}" />`, `<meta property="og:url" content="${BASE}${ruta}" />`] : []),
    ...datos.map(jsonLd),
  ];
  return html.replace('</head>', `  ${cabecera.join('\n    ')}\n  </head>`);
}

function escribir(rutaArchivo, contenido) {
  if (rutaArchivo.endsWith('.html')) verificar(rutaArchivo, contenido);
  const destino = join(DIST, rutaArchivo);
  mkdirSync(dirname(destino), { recursive: true });
  writeFileSync(destino, contenido);
}

const organizacion = datosOrganizacion(BASE);
const archivosPorRuta = [];

for (const pagina of PAGINAS_SEO) {
  const esInicio = pagina.ruta === RUTAS.inicio;
  const datos = [
    organizacion,
    ...(esInicio ? [datosSitioWeb(BASE)] : []),
    ...(!esInicio && BASE ? [datosMigas(pagina, BASE)] : []),
    ...(pagina.carrera ? [datosCurso(CARRERAS[pagina.carrera], BASE)] : []),
  ];
  const archivo = pagina.ruta === '/' ? 'index.html' : `${pagina.ruta.slice(1)}.html`;
  escribir(
    archivo,
    generarHtml({ titulo: tituloDocumento(pagina), descripcion: pagina.descripcion, contenido: cuerpo(pagina), indexar: true, ruta: pagina.ruta, datos }),
  );
  archivosPorRuta.push([pagina.ruta, archivo]);
}

escribir(
  '404.html',
  generarHtml({
    titulo: `${SEO_404.titulo} · ${NOMBRE_SITIO}`,
    descripcion: SEO_404.descripcion,
    contenido: cuerpo({ ruta: null, h1: SEO_404.h1, descripcion: SEO_404.descripcion }),
    indexar: false,
    ruta: null,
    datos: [],
  }),
);

// Netlify: primero las redirecciones del sitio anterior, después cada página a su HTML
// y, al final, cualquier otra dirección responde con la página 404 y código 404.
// El subdominio de Netlify (SITE_NAME.netlify.app) redirige al dominio propio, para que Google
// no lo indexe como una copia del sitio. Las vistas previas de Netlify usan otro subdominio.
const SUBDOMINIO_NETLIFY = process.env.SITE_NAME ? `https://${process.env.SITE_NAME}.netlify.app` : '';
const redirigirSubdominio = SUBDOMINIO_NETLIFY && BASE && BASE !== SUBDOMINIO_NETLIFY;

const redirecciones = [
  '# Generado por scripts/seo.mjs al compilar. No editar a mano.',
  ...(redirigirSubdominio ? [`${SUBDOMINIO_NETLIFY}/*  ${BASE}/:splat  301!`] : []),
  ...REDIRECCIONES_SITIO_ANTERIOR.map(([desde, hacia]) => `${desde}  ${hacia}  301`),
  ...archivosPorRuta.filter(([ruta]) => ruta !== '/').map(([ruta, archivo]) => `${ruta}  /${archivo}  200`),
  '/*  /404.html  404',
];
escribir('_redirects', `${redirecciones.join('\n')}\n`);

escribir('robots.txt', `User-agent: *\nAllow: /\n${BASE ? `\nSitemap: ${BASE}/sitemap.xml\n` : ''}`);

if (BASE) {
  const hoy = new Date().toISOString().slice(0, 10);
  const urls = PAGINAS_SEO.map(
    (p) => `  <url>\n    <loc>${BASE}${p.ruta}</loc>\n    <lastmod>${hoy}</lastmod>\n    <priority>${p.prioridad}</priority>\n  </url>`,
  );
  escribir('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
}

console.log(
  `SEO: ${PAGINAS_SEO.length} páginas, 404.html, _redirects y robots.txt generados` +
    (BASE ? `; sitemap.xml para ${BASE}` : '; sin URL del sitio, se omiten sitemap y direcciones canónicas'),
);

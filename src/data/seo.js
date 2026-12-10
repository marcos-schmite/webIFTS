// Títulos, descripciones y datos estructurados de cada página, para buscadores y redes.
// Los usa el sitio al navegar (hooks/useSeo.js) y scripts/seo.mjs al compilar, que genera
// un HTML por página con este contenido para que Google lo lea sin ejecutar JavaScript.
import { CARRERAS } from './carreras.js';
import { CICLO_INGRESO } from './ingreso.js';
import { CONTACTO, INSTITUTO, MESAS_EXAMEN, RUTAS } from './sitio.js';

// Nombre del sitio para Google: va al final de cada título, en og:site_name y en los datos
// estructurados del inicio (datosSitioWeb). Es como lo busca la gente ("ifts 19").
export const NOMBRE_SITIO = 'IFTS 19';

// Cada página que existe en el sitio. Si se agrega una ruta nueva, hay que sumarla acá:
// las direcciones que no figuran responden como página no encontrada (404).
export const PAGINAS_SEO = [
  {
    ruta: RUTAS.inicio,
    tituloCompleto: 'IFTS 19 · Tecnicaturas superiores gratuitas en CABA',
    h1: INSTITUTO.nombreCompleto,
    descripcion:
      'IFTS 19 de la Ciudad de Buenos Aires: tecnicaturas superiores gratuitas y con título oficial en Análisis de Sistemas y en Higiene y Seguridad en el Trabajo.',
    prioridad: '1.0',
  },
  {
    ruta: RUTAS.oferta,
    titulo: 'Carreras: características y requisitos',
    h1: 'Características de nuestra oferta académica',
    descripcion:
      'Tecnicaturas cortas, gratuitas y con título oficial. Cursada de lunes a viernes de 17:50 a 22:10, en modalidad mixta. Requisito: secundario completo.',
    prioridad: '0.8',
  },
  {
    ruta: RUTAS.sistemas,
    titulo: 'Tecnicatura Superior en Análisis de Sistemas',
    h1: CARRERAS.sistemas.titulo,
    descripcion:
      'Tecnicatura Superior en Análisis de Sistemas gratuita en CABA: 2 años y medio, 2400 horas y título oficial. Plan de estudios, correlativas y perfil del egresado.',
    carrera: 'sistemas',
    prioridad: '0.9',
  },
  {
    ruta: RUTAS.higiene,
    titulo: 'Tecnicatura Superior en Higiene y Seguridad en el Trabajo',
    h1: CARRERAS.higiene.titulo,
    descripcion:
      'Tecnicatura Superior en Higiene y Seguridad en el Trabajo gratuita en CABA: 3 años, 2400 horas y título oficial. Plan de estudios y perfil del egresado.',
    carrera: 'higiene',
    prioridad: '0.9',
  },
  {
    ruta: RUTAS.preingreso,
    titulo: `Ingreso ${CICLO_INGRESO}: preinscripción`,
    h1: `Ingreso ${CICLO_INGRESO}`,
    descripcion: `Cómo ingresar al IFTS 19 en ${CICLO_INGRESO}: preinscripción en el SIU Guaraní, legajo digital, turnero, ficha de inscripción, curso de preingreso, examen y preguntas frecuentes.`,
    prioridad: '0.9',
  },
  {
    ruta: RUTAS.regulares,
    titulo: 'Horarios de cursada',
    h1: 'Horarios de cursada',
    descripcion: 'Horarios de cursada del IFTS 19, por división y año, para Análisis de Sistemas y para Higiene y Seguridad en el Trabajo.',
    prioridad: '0.7',
  },
  {
    ruta: RUTAS.calendario,
    titulo: `Mesas de exámenes ${MESAS_EXAMEN.periodo}`,
    h1: `Mesas de exámenes · ${MESAS_EXAMEN.periodo}`,
    descripcion: `Mesas de exámenes finales de ${MESAS_EXAMEN.periodo.toLowerCase()} del IFTS 19, por carrera y plan, con fecha, horario y docente.`,
    prioridad: '0.7',
  },
  {
    ruta: RUTAS.egresados,
    titulo: 'Egresados: trámite de título',
    h1: 'Egresados',
    descripcion: 'Cómo pedir el título en el IFTS 19: cuándo completar el formulario de solicitud, meses de recepción (marzo y agosto), entrega del título digital y tiempos del trámite.',
    prioridad: '0.5',
  },
  {
    ruta: RUTAS.constancias,
    titulo: 'Constancias y certificados',
    h1: 'Constancias y solicitudes',
    descripcion: 'Descargá la constancia de alumno regular y los certificados de examen parcial y final del IFTS 19.',
    prioridad: '0.5',
  },
  {
    ruta: RUTAS.docentes,
    titulo: 'Docentes y autoridades',
    h1: 'Docentes y autoridades',
    descripcion:
      'Autoridades, ayudantes, bedeles y cuerpo docente de las tecnicaturas en Análisis de Sistemas y en Higiene y Seguridad en el Trabajo del IFTS 19.',
    prioridad: '0.5',
  },
  {
    ruta: RUTAS.actividades,
    titulo: 'Actividades de los estudiantes',
    h1: 'Actividades',
    descripcion: 'Fotos de las salidas, talleres y proyectos de los estudiantes del IFTS 19.',
    prioridad: '0.5',
  },
  {
    ruta: RUTAS.contacto,
    titulo: 'Contacto',
    h1: 'Contacto',
    descripcion: `Dirección (${CONTACTO.direccion}), teléfono, correo e Instagram del IFTS 19.`,
    prioridad: '0.6',
  },
];

export const SEO_404 = {
  titulo: 'Página no encontrada',
  h1: 'No encontramos esta página',
  descripcion: 'La dirección que buscás no existe en el sitio del IFTS N.º 19.',
};

export const tituloDocumento = (pagina) => pagina.tituloCompleto ?? `${pagina.titulo} · ${NOMBRE_SITIO}`;

export function seoDeRuta(pathname) {
  const ruta = pathname.replace(/\/+$/, '') || '/';
  return PAGINAS_SEO.find((pagina) => pagina.ruta === ruta) ?? null;
}

// Redirecciones permanentes (301) desde las direcciones del sitio anterior. Sirven cuando
// el dominio del instituto apunte a este sitio: Google traslada el posicionamiento ganado.
export const REDIRECCIONES_SITIO_ANTERIOR = [
  ['/sitio', RUTAS.inicio],
  ['/sitio/', RUTAS.inicio],
  ['/sitio/index.php', RUTAS.inicio],
  ['/sitio/caracteristicas.php', RUTAS.oferta],
  ['/sitio/analisis.php', RUTAS.sistemas],
  ['/sitio/higiene.php', RUTAS.higiene],
  ['/sitio/ingresantes.php', RUTAS.preingreso],
  ['/sitio/regulares.php', RUTAS.calendario],
  ['/sitio/calendario.php', RUTAS.calendario],
  ['/sitio/egresados.php', RUTAS.egresados],
  ['/sitio/constancias.php', RUTAS.constancias],
  ['/sitio/docentes.php', RUTAS.docentes],
  ['/sitio/*', RUTAS.inicio],
];

// Datos estructurados (schema.org) del instituto: Google los usa para entender quién es,
// dónde queda y cómo se lo nombra ("IFTS 19", "IFTS N° 19"...).
export function datosOrganizacion(urlBase) {
  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: INSTITUTO.nombreCompleto,
    alternateName: ['IFTS 19', 'IFTS19', 'IFTS N° 19', 'IFTS N.º 19', 'IFTS Nro. 19', 'Instituto de Formación Técnica Superior 19'],
    ...(urlBase && { url: `${urlBase}/`, logo: `${urlBase}/img/logo-ifts-512.png` }),
    email: CONTACTO.email,
    telephone: '+54 11 2085-7745',
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Catamarca 143',
      addressLocality: 'Ciudad Autónoma de Buenos Aires',
      addressRegion: 'CABA',
      addressCountry: 'AR',
    },
    sameAs: [CONTACTO.instagram],
  };
}

// Va solo en el inicio. Google lo usa para elegir el nombre del sitio que muestra arriba de
// cada resultado; tiene que coincidir con el título del inicio y con og:site_name.
export function datosSitioWeb(urlBase) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: NOMBRE_SITIO,
    alternateName: ['IFTS N.º 19', 'IFTS19', INSTITUTO.nombreCompleto],
    ...(urlBase && { url: `${urlBase}/` }),
    inLanguage: 'es-AR',
  };
}

// Las mismas migas que muestra PageHeader: Inicio › (Oferta académica ›) página.
export function datosMigas(pagina, urlBase) {
  const pasos = [
    { nombre: 'Inicio', ruta: RUTAS.inicio },
    ...(pagina.carrera ? [{ nombre: 'Oferta académica', ruta: RUTAS.oferta }] : []),
    { nombre: pagina.h1, ruta: pagina.ruta },
  ];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: pasos.map((paso, indice) => ({
      '@type': 'ListItem',
      position: indice + 1,
      name: paso.nombre,
      item: `${urlBase}${paso.ruta}`,
    })),
  };
}

export function datosCurso(carrera, urlBase) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: carrera.titulo.replace('Técnico Superior', 'Tecnicatura Superior'),
    description: carrera.resumen,
    educationalCredentialAwarded: carrera.titulo,
    inLanguage: 'es',
    isAccessibleForFree: true,
    ...(urlBase && { url: `${urlBase}${carrera.ruta}` }),
    provider: {
      '@type': 'EducationalOrganization',
      name: INSTITUTO.nombreCompleto,
      ...(urlBase && { sameAs: `${urlBase}/` }),
    },
  };
}

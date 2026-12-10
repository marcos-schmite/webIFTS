// Datos generales del sitio. Todos los archivos (imágenes, PDF, constancias y video)
// están dentro del sitio, en la carpeta public/: no dependen de ningún otro servidor.
// Para reemplazar uno, copiá el archivo nuevo en public/ y actualizá su ruta acá.

export const INSTITUTO = {
  nombre: 'IFTS N.º 19',
  nombreCompleto: 'Instituto de Formación Técnica Superior N.º 19',
  distrito: 'D.E. 6',
  logo: '/img/logo-ifts-192.png',
  video: '/video/presentacion.mp4',
};

export const IMAGENES = {
  sistemas: '/img/sistemas.webp',
  higiene: '/img/higiene-seguridad.webp',
  estudiantes: '/img/estudiantes.webp',
};

export const CONTACTO = {
  direccion: 'Catamarca 143, CABA',
  mapa: 'https://maps.app.goo.gl/qHbU46ruTYiLMxAP8',
  mapaEmbebido: 'https://maps.google.com/maps?q=Catamarca%20143%2C%20CABA%2C%20Argentina&z=16&output=embed',
  email: 'dfts_ifts19_de6@bue.edu.ar',
  emailInscripciones: 'inscripciones.ifts19@gmail.com',
  emailPreingreso: 'preingreso.ifts@bue.edu.ar',
  telefono: '(011) 2085-7745',
  telefonoEnlace: 'tel:+541120857745',
  instagram: 'https://www.instagram.com/ifts_19/',
  instagramUsuario: '@ifts_19',
};

export const ENLACES = {
  siuPreinscripcion: 'https://guarani-autogestionagencia.bue.edu.ar/preinscripcion/DGAHPEF/',
  siuGuarani: 'https://guarani-autogestionagencia.bue.edu.ar/',
  aulaVirtual: 'https://aulasvirtuales.bue.edu.ar/',
  // Aula del curso de preingreso en el campus de la Ciudad; ahí también se rinde el examen.
  cursoPreingreso: 'https://aulasvirtuales.bue.edu.ar/course/view.php?id=24280',
  formacionTecnica: 'https://buenosaires.gob.ar/educacion/agencia-de-habilidades-para-el-futuro/formacion-tecnica-superior',
  solicitudTitulo: 'https://forms.gle/yt6j8ATMi3J7fA6i7',
  // Formularios que los ingresantes completan después de preinscribirse.
  legajoDigital: 'https://forms.gle/XJFCSHYmKzQZzExP8',
  turnero: 'https://forms.gle/zeZPicyWMV9j92Hd6',
  fotosColacion:
    'https://docs.google.com/forms/d/e/1FAIpQLScKxCJb1BwS1dZVfdMt0tINNJv6EUtYeBkykGnjNuGL58sVpg/viewform',
};

// Convenio con AMET. Para mostrar el logo oficial, copialo en public/ y poné su ruta en logo
// (por ejemplo '/amet-logo.png'). Mientras sea null se muestra la sigla.
export const AMET = {
  sigla: 'AMET',
  nombre: 'Asociación del Magisterio de Enseñanza Técnica',
  logo: null,
};

export const VIDEOS = {
  preinscripcion: { id: 'yElsurlbF74', titulo: 'Cómo preinscribirte a una tecnicatura superior' },
  aulaVirtual: { id: 'LJnHP_I4Vbk', titulo: 'Ingreso a las aulas virtuales (Moodle de la Ciudad)' },
  amet: { id: '3D3nWi2pYHw', titulo: 'Instituto AMET' },
};

export const ARCHIVOS = {
  horarios: '/docs/horarios-2026-2c.pdf',
  planNuevoAds: '/docs/planes/plan-nuevo-ads.pdf',
  planCierreAds: '/docs/planes/plan-cierre-ads.pdf',
  planNuevoHys: '/docs/planes/plan-nuevo-hys.pdf',
  planCierreHys: '/docs/planes/plan-cierre-hys.pdf',
  // Ficha que el ingresante imprime, completa, firma y lleva en la carpeta.
  fichaInscripcion: '/docs/ficha-de-inscripcion.pdf',
  guiaIngreso: '/img/guia-ingreso-2027.webp',
};

// Mesas de exámenes vigentes. Cada turno, copiá los PDF nuevos en public/docs/mesas/
// y actualizá el período y las rutas.
export const MESAS_EXAMEN = {
  periodo: 'Diciembre 2026',
  listas: [
    { id: 'planes-anteriores', pestana: 'Planes anteriores', titulo: 'Planes anteriores', src: '/docs/mesas/mesas-2612-planes-anteriores.pdf' },
    { id: 'ads', pestana: 'Análisis de Sistemas', titulo: 'Análisis de Sistemas', src: '/docs/mesas/mesas-2612-ads.pdf' },
    { id: 'hys-a', pestana: 'Higiene y Seguridad · A', titulo: 'Higiene y Seguridad en el Trabajo, División A', src: '/docs/mesas/mesas-2612-hys-a.pdf' },
    { id: 'hys-b', pestana: 'Higiene y Seguridad · B', titulo: 'Higiene y Seguridad en el Trabajo, División B', src: '/docs/mesas/mesas-2612-hys-b.pdf' },
  ],
};

export const CONSTANCIAS = [
  {
    id: 'regular',
    titulo: 'Constancia de alumno regular',
    higiene: '/docs/constancias/constancia-regular-higiene.docx',
    sistemas: '/docs/constancias/constancia-regular-sistemas.docx',
  },
  {
    id: 'parcial',
    titulo: 'Certificado de examen parcial',
    higiene: '/docs/constancias/constancia-parcial-higiene.docx',
    sistemas: '/docs/constancias/constancia-parcial-sistemas.docx',
  },
  {
    id: 'final',
    titulo: 'Certificado de examen final',
    higiene: '/docs/constancias/constancia-final-higiene.docx',
    sistemas: '/docs/constancias/constancia-final-sistemas.docx',
  },
];

export const RUTAS = {
  inicio: '/',
  oferta: '/oferta-academica',
  sistemas: '/oferta-academica/analisis-de-sistemas',
  higiene: '/oferta-academica/higiene-y-seguridad',
  preingreso: '/preingreso',
  regulares: '/alumnos/regulares',
  egresados: '/alumnos/egresados',
  calendario: '/alumnos/calendario',
  constancias: '/alumnos/constancias',
  docentes: '/docentes',
  actividades: '/actividades',
  contacto: '/contacto',
};

export const NAVEGACION = [
  { etiqueta: 'Inicio', to: RUTAS.inicio },
  {
    etiqueta: 'Oferta académica',
    items: [
      { etiqueta: 'Características de las carreras', to: RUTAS.oferta },
      { etiqueta: 'Técnico Superior en Análisis de Sistemas', to: RUTAS.sistemas },
      { etiqueta: 'Técnico Superior en Higiene y Seguridad en el Trabajo', to: RUTAS.higiene },
    ],
  },
  { etiqueta: 'Preingreso', to: RUTAS.preingreso },
  {
    etiqueta: 'Alumnos',
    items: [
      { etiqueta: 'Ingresantes', detalle: 'Fechas y pasos del preingreso', to: RUTAS.preingreso },
      { etiqueta: 'Regulares', detalle: 'Horarios de cursada', to: RUTAS.regulares },
      { etiqueta: 'Egresados', detalle: 'Trámite de título', to: RUTAS.egresados },
      { etiqueta: 'Calendario académico', detalle: 'Mesas de exámenes', to: RUTAS.calendario },
      { etiqueta: 'Constancias', detalle: 'Certificados para descargar', to: RUTAS.constancias },
    ],
  },
  {
    etiqueta: 'SIU y Aula Virtual',
    items: [
      { etiqueta: 'SIU (primer ingreso)', detalle: 'Crear usuario y preinscribirse', href: ENLACES.siuPreinscripcion },
      { etiqueta: 'Curso de preingreso', detalle: 'Aula virtual del curso y del examen', href: ENLACES.cursoPreingreso },
      { etiqueta: 'SIU Guaraní', detalle: 'Autogestión de estudiantes', href: ENLACES.siuGuarani },
      { etiqueta: 'Aula Virtual', detalle: 'Campus de la Ciudad', href: ENLACES.aulaVirtual },
    ],
  },
  { etiqueta: 'Docentes', to: RUTAS.docentes },
  { etiqueta: 'Actividades', to: RUTAS.actividades },
  { etiqueta: 'Solicitudes', to: RUTAS.constancias },
  { etiqueta: 'Contacto', to: RUTAS.contacto },
];

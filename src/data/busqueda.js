import { ACTIVIDADES } from './actividades.js';
import { LISTA_CARRERAS } from './carreras.js';
import { AUTORIDADES, CUERPO_DOCENTE } from './docentes.js';
import { horariosVigentes } from './horarios.js';
import { ARCHIVOS, CONSTANCIAS, ENLACES, MESAS_EXAMEN, RUTAS } from './sitio.js';

export const normalizar = (texto) =>
  texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();

const PAGINAS = [
  { titulo: 'Inicio', to: RUTAS.inicio },
  { titulo: 'Características de las carreras', detalle: 'Modalidad, días, horario y requisitos', to: RUTAS.oferta },
  { titulo: 'Ingreso y preinscripción', detalle: 'Fechas, pasos, legajo digital, turnero, documentación, examen y preguntas frecuentes', to: RUTAS.preingreso },
  { titulo: 'Horarios de cursada', detalle: 'Alumnos regulares, por división y año', to: RUTAS.regulares },
  { titulo: 'Egresados', detalle: 'Trámite de título y acto de colación', to: RUTAS.egresados },
  { titulo: 'Calendario académico', detalle: 'Mesas de exámenes, finales', to: RUTAS.calendario },
  { titulo: 'Constancias y solicitudes', detalle: 'Certificados para descargar', to: RUTAS.constancias },
  { titulo: 'Docentes y autoridades', detalle: 'Cuerpo docente, rectoría, bedelía', to: RUTAS.docentes },
  { titulo: 'Actividades', detalle: 'Fotos de salidas, talleres y proyectos de los estudiantes', to: RUTAS.actividades },
  { titulo: 'Contacto', detalle: 'Dirección, correo, teléfono e Instagram', to: RUTAS.contacto },
];

const ENLACES_EXTERNOS = [
  { titulo: 'SIU (primer ingreso)', detalle: 'Crear usuario y preinscribirse', href: ENLACES.siuPreinscripcion },
  { titulo: 'SIU Guaraní', detalle: 'Autogestión de estudiantes', href: ENLACES.siuGuarani },
  { titulo: 'Aula Virtual', detalle: 'Campus de la Ciudad', href: ENLACES.aulaVirtual },
  { titulo: 'Curso de preingreso y examen (aula virtual)', detalle: 'Ingresantes: aula del curso en el campus de la Ciudad', href: ENLACES.cursoPreingreso },
  { titulo: 'Legajo digital (formulario)', detalle: 'Ingresantes: completar después de preinscribirse', href: ENLACES.legajoDigital },
  { titulo: 'Turnero (formulario)', detalle: 'Ingresantes: completar después de preinscribirse', href: ENLACES.turnero },
  { titulo: 'Solicitud de título (formulario)', detalle: 'Egresados: pedido del título en línea', href: ENLACES.solicitudTitulo },
];

const DOCUMENTOS = [
  ...(horariosVigentes() ? [{ titulo: 'Horarios del cuatrimestre (PDF)', href: ARCHIVOS.horarios }] : []),
  ...MESAS_EXAMEN.listas.map((m) => ({ titulo: `Mesas de exámenes ${MESAS_EXAMEN.periodo}: ${m.titulo} (PDF)`, href: m.src })),
  { titulo: 'Ficha de inscripción (PDF)', detalle: 'Ingresantes: imprimir, completar y firmar', href: ARCHIVOS.fichaInscripcion },
  { titulo: 'Guía visual del ingreso (imagen)', href: ARCHIVOS.guiaIngreso },
  ...LISTA_CARRERAS.flatMap((c) => [
    { titulo: `Plan de estudios nuevo: ${c.nombreCorto} (PDF)`, href: c.planNuevo },
    { titulo: `Plan de estudios de cierre: ${c.nombreCorto} (PDF)`, href: c.planCierre },
  ]),
  ...CONSTANCIAS.flatMap((c) =>
    LISTA_CARRERAS.map((carrera) => ({
      titulo: `${c.titulo}: ${carrera.nombreCorto} (Word)`,
      href: c[carrera.id],
    })),
  ),
];

const CARRERAS = LISTA_CARRERAS.map((c) => ({ titulo: c.titulo, detalle: c.resumen, to: c.ruta }));

const MATERIAS = LISTA_CARRERAS.flatMap((c) =>
  c.plan.flatMap(({ titulo, materias }) =>
    materias.map((materia) => ({
      titulo: materia.nombre,
      detalle: `${c.nombreCorto} · ${titulo} · código ${materia.codigo}`,
      to: c.ruta,
    })),
  ),
);

const SALIDAS_Y_TALLERES = ACTIVIDADES.map((a) => ({ titulo: a.titulo, detalle: a.descripcion, to: RUTAS.actividades }));

const conTipo = (tipo, lista) => lista.map((item) => ({ ...item, tipo }));

const preparar = (lista) =>
  lista.map((item) => ({
    ...item,
    clave: item.to ?? item.href,
    texto: normalizar(`${item.titulo} ${item.detalle ?? ''} ${item.tipo}`),
  }));

// Todo lo que no cambia: páginas, carreras, documentos, materias y actividades.
const INDICE_FIJO = preparar([
  ...conTipo('Página', PAGINAS),
  ...conTipo('Carrera', CARRERAS),
  ...conTipo('Enlace', ENLACES_EXTERNOS),
  ...conTipo('Documento', DOCUMENTOS),
  ...conTipo('Materia', MATERIAS),
  ...conTipo('Actividad', SALIDAS_Y_TALLERES),
]);

// Las personas salen de la planilla de docentes (o de su copia de respaldo).
const personasPorListado = new WeakMap();

function indiceDePersonas(docentes) {
  if (!personasPorListado.has(docentes)) {
    const personas = [
      ...docentes.autoridades.flatMap(({ cargo, personas: nombres }) =>
        nombres.map((nombre) => ({ titulo: nombre, detalle: cargo, to: RUTAS.docentes })),
      ),
      ...docentes.cuerpoDocente.map(({ nombre }) => ({
        titulo: nombre,
        detalle: 'Cuerpo docente',
        to: `${RUTAS.docentes}?buscar=${encodeURIComponent(nombre)}`,
      })),
    ];
    personasPorListado.set(docentes, preparar(conTipo('Persona', personas)));
  }
  return personasPorListado.get(docentes);
}

const RESPALDO = { autoridades: AUTORIDADES, cuerpoDocente: CUERPO_DOCENTE };

export const SUGERENCIAS = INDICE_FIJO.filter((item) =>
  [RUTAS.regulares, RUTAS.calendario, RUTAS.preingreso, RUTAS.constancias, ENLACES.siuGuarani, ENLACES.aulaVirtual].includes(item.clave),
);

// docentes: lo que devuelve la planilla; si todavía no cargó, se usa la copia de respaldo.
export function buscar(consulta, docentes = RESPALDO) {
  const terminos = normalizar(consulta).split(/\s+/).filter(Boolean);
  if (terminos.length === 0) return SUGERENCIAS;
  return [...INDICE_FIJO, ...indiceDePersonas(docentes)].filter((item) => terminos.every((t) => item.texto.includes(t))).slice(0, 30);
}

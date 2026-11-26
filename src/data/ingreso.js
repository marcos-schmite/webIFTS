// Cronograma del ingreso. Cuando se abra un nuevo ciclo, alcanza con actualizar
// CICLO_INGRESO y las fechas (AAAA-MM-DD): los estados se calculan solos con la fecha del día.
export const CICLO_INGRESO = 2027;

// Pasos del ingreso, en orden. Si la fuente oficial solo indica desde cuándo rige
// un paso, se deja sin "hasta": muestra "Próximamente" antes de esa fecha y nada después.
export const ETAPAS_INGRESO = [
  {
    id: 'preinscripcion',
    titulo: 'Preinscribite',
    desde: '2026-11-23',
    hasta: '2027-02-23',
    resumen: 'Anotate en el SIU Guaraní y guardá el comprobante.',
    detalle:
      'Entrá al SIU Guaraní, completá tus datos, adjuntá la documentación y elegí el IFTS 19 y la carrera que querés estudiar. Al terminar, guardá el comprobante.',
  },
  {
    id: 'curso',
    titulo: 'Prepará tu ingreso',
    nota: 'Curso optativo',
    desde: '2026-12-09',
    hasta: '2027-03-03',
    resumen: 'Curso optativo en el aula virtual para llegar mejor al examen.',
    detalle:
      'Después de preinscribirte te llegan por correo las instrucciones para entrar al aula virtual. Conviene leer los materiales y hacer las actividades: te preparan para el examen.',
  },
  {
    id: 'examen',
    titulo: 'Rendí el examen',
    nota: 'Obligatorio y presencial',
    desde: '2027-02-10',
    hasta: '2027-03-03',
    resumen: 'Obligatorio y presencial, en el instituto.',
    detalle:
      'Se rinde en el instituto, dura 90 minutos y hay un solo intento. Consultá con el IFTS 19 los detalles de tu convocatoria.',
  },
  {
    id: 'vacante',
    titulo: 'Confirmá tu vacante',
    desde: '2027-03-08',
    resumen: 'Por orden de mérito, según puntaje y vacantes.',
    detalle:
      'El ingreso es por orden de mérito, según el puntaje obtenido y las vacantes disponibles. Si te asignan una vacante, el instituto te avisa cuándo presentar la documentación.',
  },
  {
    id: 'clases',
    titulo: '¡Empezá las clases!',
    desde: '2027-03-15',
    etiqueta: '1.º año: desde el 15 de marzo de 2027',
    resumen: '2.º y 3.º año empiezan antes, desde el 8 de marzo.',
    detalle: 'Para 2.º y 3.º año, el inicio de clases está previsto a partir del 8 de marzo de 2027.',
  },
];

export const RECESO = { desde: '2026-12-19', hasta: '2027-02-10' };

export function fechaDeHoy() {
  const hoy = new Date();
  const mes = String(hoy.getMonth() + 1).padStart(2, '0');
  const dia = String(hoy.getDate()).padStart(2, '0');
  return `${hoy.getFullYear()}-${mes}-${dia}`;
}

// Devuelve 'proxima', 'abierta', 'finalizada' o null (paso sin fecha de cierre que ya empezó).
export function estadoDeEtapa({ desde, hasta }, hoy = fechaDeHoy()) {
  if (hoy < desde) return 'proxima';
  if (!hasta) return null;
  return hoy > hasta ? 'finalizada' : 'abierta';
}

export function formatearFecha(iso) {
  const [anio, mes, dia] = iso.split('-').map(Number);
  return new Date(anio, mes - 1, dia).toLocaleDateString('es-AR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function textoFechas(etapa) {
  if (etapa.etiqueta) return etapa.etiqueta;
  if (!etapa.hasta) return `Desde el ${formatearFecha(etapa.desde)}`;
  return `Del ${formatearFecha(etapa.desde)} al ${formatearFecha(etapa.hasta)}`;
}

// Autoridades y docentes. La página /docentes los lee de esta planilla de Google cada vez
// que alguien la abre. Lo que está más abajo es una copia de respaldo, que se muestra
// mientras carga o si la planilla no responde.
//
// Formato de la planilla (primera pestaña):
// - Fila 1, títulos: la columna cuyo título dice "HIGIENE" tiene los docentes de Higiene y
//   Seguridad; la que dice "SISTEMAS", los de Análisis de Sistemas; la otra, las autoridades.
// - Columna de autoridades: cada cargo en MAYÚSCULAS y sin coma (por ejemplo, BEDELES),
//   seguido de las personas que lo ocupan, una por fila, como "Apellido, Nombre".
// - Columnas de carreras: un docente por celda, como "Apellido, Nombre".
// La planilla tiene que estar compartida como "Cualquier persona con el enlace puede ver".
export const PLANILLA_DOCENTES = { id: '15qDfjfh1fJRIILZjlnYw7zpFbQkZ2EUm7bcJ6UJ6aUk', gid: '0' };

const capitalizar = (texto) => texto.charAt(0).toLocaleUpperCase('es') + texto.slice(1).toLocaleLowerCase('es');

// "COSTA SCHMITE, Marcos Roberto" pasa a "Costa Schmite, Marcos Roberto".
// Respeta los títulos como "Prof. Lic." y las palabras que ya están bien escritas.
export function normalizarNombre(nombre) {
  return nombre
    .trim()
    .replace(/\s+/g, ' ')
    .split(' ')
    .map((palabra) => (/\p{L}{2,}/u.test(palabra) && palabra === palabra.toLocaleUpperCase('es') ? capitalizar(palabra) : palabra))
    .join(' ');
}

const esCargo = (celda) => !celda.includes(',') && celda === celda.toLocaleUpperCase('es');

// Lista única en orden alfabético; quien da clases en ambas carreras aparece una sola vez.
function armarCuerpoDocente(higiene, sistemas) {
  return [...new Set([...higiene, ...sistemas])]
    .sort((a, b) => a.localeCompare(b, 'es'))
    .map((nombre) => ({
      nombre,
      carreras: [sistemas.includes(nombre) && 'sistemas', higiene.includes(nombre) && 'higiene'].filter(Boolean),
    }));
}

// Convierte las filas de la planilla en autoridades y cuerpo docente.
// Devuelve null si no reconoce el formato, para que se use la copia de respaldo.
export function interpretarPlanillaDocentes(filas) {
  const [titulos = [], ...resto] = filas;
  const columna = (palabra) => titulos.findIndex((t) => t.toLocaleUpperCase('es').includes(palabra));
  const colHigiene = columna('HIGIENE');
  const colSistemas = columna('SISTEMAS');
  if (colHigiene < 0 || colSistemas < 0) return null;
  const colAutoridades = titulos.findIndex((_, i) => i !== colHigiene && i !== colSistemas);

  const autoridades = [];
  const higiene = [];
  const sistemas = [];
  for (const fila of resto) {
    const celda = (i) => (i >= 0 ? (fila[i] ?? '').trim() : '');
    const autoridad = celda(colAutoridades);
    if (autoridad) {
      if (esCargo(autoridad)) autoridades.push({ cargo: capitalizar(autoridad), personas: [] });
      else if (autoridades.length > 0) autoridades.at(-1).personas.push(normalizarNombre(autoridad));
    }
    if (celda(colHigiene)) higiene.push(normalizarNombre(celda(colHigiene)));
    if (celda(colSistemas)) sistemas.push(normalizarNombre(celda(colSistemas)));
  }

  const cuerpoDocente = armarCuerpoDocente(higiene, sistemas);
  if (cuerpoDocente.length === 0) return null;
  return { autoridades: autoridades.filter((a) => a.personas.length > 0), cuerpoDocente };
}

// ---------------------------------------------------------------------------
// Copia de respaldo: igual a la planilla al 26 de noviembre de 2026.

export const AUTORIDADES = [
  { cargo: 'Rectora', personas: ['Prof. Lic. Fernández, Claudia Carina'] },
  { cargo: 'Secretaria académica', personas: ['Prof. Cdora. García, Eliana Karina'] },
  { cargo: 'Secretaria administrativa', personas: ['Poncino, Noelia Gabriela'] },
  { cargo: 'Asesor pedagógico', personas: ['Nehmi, Karim'] },
  { cargo: 'Tutor', personas: ['Irusta, Alejandro'] },
  {
    cargo: 'Ayudantes de trabajos prácticos',
    personas: ['Costa Schmite, Marcos Roberto', 'Manterola, Francisco', 'Varela, Federico'],
  },
  { cargo: 'Bedeles', personas: ['Falcón, Silvia', 'García, María Paz', 'Ricci, Mariana'] },
];

const HIGIENE = [
  'Alfonso, Luciana Antonela',
  'Buyo, Fernando Sebastian',
  'Caneda Sanín, Adriana',
  'De Gennaro, Florencia Luciana',
  'Del Rosal, David Juan',
  'Escobar, Jorge Antonio',
  'Fernández, Leonardo Gabriel',
  'Ferraiolo, Gabriel Leandro',
  'Fontan, Leandro',
  'Franco, Victor Osvaldo',
  'Galván, Dario Amador',
  'Gray, Paul Marcelo',
  'Irusta, Alejandro José',
  'Martinez, Jorge Gabriel',
  'Ocampo, Monica Graciela',
  'Opazo, Magdalena',
  'Puca, Cesar Daniel',
  'Quereilhac, Gonzalo Pablo',
  'Ramirez, Cesar Marcelo',
  'Ricci, Hernán Pablo',
  'Rivera Alache, Luis Alberto Vicente',
];

const SISTEMAS = [
  'Acri, Maria Del Carmen',
  'Barbeito, Gustavo Ruben',
  'Brezovec, Patricia Josefa',
  'Costa Schmite, Marcos Roberto',
  'Cunill, María Victoria',
  'De Gennaro, Florencia Luciana',
  'Diaz Menendez, Daniela',
  'Fernández, Leonardo Gabriel',
  'Fortunato, Hugo Oscar',
  'Hernandez Chong, Luis Rafael',
  'Roncoroni, Gustavo',
  'Torres, Matías Alejo',
];

export const CUERPO_DOCENTE = armarCuerpoDocente(HIGIENE, SISTEMAS);

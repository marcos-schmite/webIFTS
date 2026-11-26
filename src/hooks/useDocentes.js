import { useEffect, useState } from 'react';
import { AUTORIDADES, CUERPO_DOCENTE, interpretarPlanillaDocentes, PLANILLA_DOCENTES } from '../data/docentes.js';
import { parsearCsv } from '../utils/csv.js';

const RESPALDO = { autoridades: AUTORIDADES, cuerpoDocente: CUERPO_DOCENTE, origen: 'respaldo' };

// Lee autoridades y docentes de la planilla de Google. Mientras carga, o si la planilla
// no responde o cambió de formato, devuelve la copia de respaldo de data/docentes.js.
export default function useDocentes() {
  const [datos, setDatos] = useState(RESPALDO);

  useEffect(() => {
    const control = new AbortController();
    const { id, gid } = PLANILLA_DOCENTES;

    fetch(`https://docs.google.com/spreadsheets/d/${id}/export?format=csv&gid=${gid}`, { signal: control.signal })
      .then((respuesta) => {
        if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
        return respuesta.text();
      })
      .then((texto) => {
        const resultado = interpretarPlanillaDocentes(parsearCsv(texto));
        if (!resultado) throw new Error('la planilla no tiene el formato esperado');
        setDatos({ ...resultado, origen: 'planilla' });
      })
      .catch((error) => {
        if (error.name !== 'AbortError') console.warn('Docentes: se muestra la copia de respaldo.', error);
      });

    return () => control.abort();
  }, []);

  return datos;
}

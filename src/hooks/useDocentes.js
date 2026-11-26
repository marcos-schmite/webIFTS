import { useEffect, useState } from 'react';
import { AUTORIDADES, CUERPO_DOCENTE, interpretarPlanillaDocentes, PLANILLA_DOCENTES } from '../data/docentes.js';
import { parsearCsv } from '../utils/csv.js';

const RESPALDO = { autoridades: AUTORIDADES, cuerpoDocente: CUERPO_DOCENTE, origen: 'respaldo' };

let pedido = null;

// Lee la planilla una sola vez por visita y la comparten la página de Docentes y el buscador.
// Devuelve null si falla o si el formato no se reconoce; en ese caso se reintenta en la próxima llamada.
export function cargarDocentes() {
  if (!pedido) {
    const { id, gid } = PLANILLA_DOCENTES;
    pedido = fetch(`https://docs.google.com/spreadsheets/d/${id}/export?format=csv&gid=${gid}`)
      .then((respuesta) => {
        if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
        return respuesta.text();
      })
      .then((texto) => {
        const resultado = interpretarPlanillaDocentes(parsearCsv(texto));
        if (!resultado) throw new Error('la planilla no tiene el formato esperado');
        return { ...resultado, origen: 'planilla' };
      })
      .catch((error) => {
        console.warn('Docentes: se usa la copia de respaldo.', error);
        pedido = null;
        return null;
      });
  }
  return pedido;
}

// Autoridades y docentes de la planilla. Mientras carga, o si falla, devuelve la copia de respaldo.
export default function useDocentes() {
  const [datos, setDatos] = useState(RESPALDO);

  useEffect(() => {
    let activo = true;
    cargarDocentes().then((resultado) => {
      if (activo && resultado) setDatos(resultado);
    });
    return () => {
      activo = false;
    };
  }, []);

  return datos;
}

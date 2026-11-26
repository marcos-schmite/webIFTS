import { useState } from 'react';
import { Box, Button, Tab, Tabs } from '@mui/material';
import { Link as LinkRouter } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import Seccion from '../components/Seccion.jsx';
import VisorPdf from '../components/VisorPdf.jsx';
import { MESAS_EXAMEN, RUTAS } from '../data/sitio.js';

export default function Calendario() {
  const [activa, setActiva] = useState(0);
  const mesa = MESAS_EXAMEN.listas[activa];

  return (
    <>
      <PageHeader
        titulo={`Mesas de exámenes · ${MESAS_EXAMEN.periodo}`}
        antetitulo="Calendario académico · Alumnos regulares"
        descripcion="Elegí tu carrera o plan para ver los llamados, con fecha, horario y docente de cada materia."
      >
        <Button variant="outlined" component={LinkRouter} to={RUTAS.regulares}>
          Ver horarios de cursada
        </Button>
      </PageHeader>

      <Seccion>
        <Tabs
          value={activa}
          onChange={(_, valor) => setActiva(valor)}
          variant="scrollable"
          allowScrollButtonsMobile
          aria-label="Mesas por carrera y plan"
          sx={{ mb: 3, borderBottom: '1px solid', borderColor: 'divider', '& .MuiTab-root': { textTransform: 'none', fontWeight: 700 } }}
        >
          {MESAS_EXAMEN.listas.map((m) => (
            <Tab key={m.id} label={m.pestana} />
          ))}
        </Tabs>
        <Box role="tabpanel" aria-label={mesa.titulo}>
          <VisorPdf src={mesa.src} titulo={`Mesas de exámenes ${MESAS_EXAMEN.periodo}: ${mesa.titulo}`} alto={700} />
        </Box>
      </Seccion>
    </>
  );
}

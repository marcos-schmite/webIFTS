import { useState } from 'react';
import { Alert, Button, Paper, Typography } from '@mui/material';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { Link as LinkRouter } from 'react-router-dom';
import GrillaHorarios from '../components/GrillaHorarios.jsx';
import PageHeader from '../components/PageHeader.jsx';
import Seccion, { EncabezadoSeccion } from '../components/Seccion.jsx';
import VisorPdf from '../components/VisorPdf.jsx';
import { horariosVigentes, PERIODO_HORARIOS } from '../data/horarios.js';
import { ETAPAS_INGRESO, textoFechas } from '../data/ingreso.js';
import { ARCHIVOS, ENLACES, RUTAS } from '../data/sitio.js';

const INICIO_CLASES = ETAPAS_INGRESO.find((etapa) => etapa.id === 'clases');

function Accesos() {
  return (
    <>
      <Button variant="contained" endIcon={<OpenInNewIcon />} href={ENLACES.siuGuarani} target="_blank" rel="noopener noreferrer">
        SIU Guaraní
      </Button>
      <Button variant="outlined" endIcon={<OpenInNewIcon />} href={ENLACES.aulaVirtual} target="_blank" rel="noopener noreferrer">
        Aula Virtual
      </Button>
      <Button variant="outlined" component={LinkRouter} to={RUTAS.calendario}>
        Mesas de exámenes
      </Button>
    </>
  );
}

// Cuando termina el cuatrimestre (FIN_HORARIOS en data/horarios.js) se avisa que los
// horarios nuevos todavía no se publicaron, en lugar de mostrar una grilla vencida.
function SinHorarios() {
  return (
    <>
      <PageHeader
        titulo="Horarios de cursada"
        antetitulo="Alumnos regulares"
        descripcion={`El ${PERIODO_HORARIOS} terminó. Los horarios del próximo cuatrimestre se van a publicar acá antes del inicio de clases.`}
      >
        <Accesos />
      </PageHeader>

      <Seccion>
        <Paper variant="outlined" sx={{ p: { xs: 2.5, md: 3 }, maxWidth: 720, backgroundImage: 'none' }}>
          <Typography variant="h3" sx={{ mb: 1 }}>
            Inicio de clases
          </Typography>
          {INICIO_CLASES && (
            <>
              <Typography sx={{ fontWeight: 700 }}>{textoFechas(INICIO_CLASES)}</Typography>
              <Typography sx={{ mt: 0.5, color: 'text.secondary', lineHeight: 1.6 }}>{INICIO_CLASES.detalle}</Typography>
            </>
          )}
        </Paper>
      </Seccion>
    </>
  );
}

export default function Regulares() {
  const [vigentes] = useState(() => horariosVigentes());
  if (!vigentes) return <SinHorarios />;

  return (
    <>
      <PageHeader
        titulo="Horarios de cursada"
        antetitulo="Alumnos regulares"
        descripcion={`Grilla del ${PERIODO_HORARIOS}. Elegí tu división y tu año: la próxima vez que entres, tu elección va a seguir guardada.`}
      >
        <Accesos />
      </PageHeader>

      <Seccion>
        <GrillaHorarios />
        <Alert severity="info" variant="outlined" sx={{ mt: 3 }}>
          Esta grilla se transcribió del PDF oficial. Ante cualquier diferencia, vale lo que indique el PDF.
        </Alert>
      </Seccion>

      <Seccion alterna>
        <EncabezadoSeccion antetitulo="Documento oficial" titulo={`Horarios ${PERIODO_HORARIOS}`} />
        <VisorPdf src={ARCHIVOS.horarios} titulo={`Horarios del ${PERIODO_HORARIOS} (PDF)`} alto={640} />
      </Seccion>
    </>
  );
}

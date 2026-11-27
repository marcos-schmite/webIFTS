import { useState } from 'react';
import { Alert, Box, Button, Chip, Paper, Typography } from '@mui/material';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import PhotoCameraOutlinedIcon from '@mui/icons-material/PhotoCameraOutlined';
import PageHeader from '../components/PageHeader.jsx';
import Seccion, { EncabezadoSeccion } from '../components/Seccion.jsx';
import { ENLACES } from '../data/sitio.js';

const MARZO = 2;
const AGOSTO = 7;

const DOCUMENTACION = [
  'Fotocopia actualizada del DNI, de ambos lados (último ejemplar emitido por el Ministerio del Interior).',
  'Libreta de estudiante.',
];

function textoRecepcion(mes) {
  if (mes === MARZO || mes === AGOSTO) return { etiqueta: 'Recepción abierta este mes', color: 'primary' };
  const proximo = mes > MARZO && mes < AGOSTO ? 'agosto' : 'marzo';
  return { etiqueta: `Próxima recepción: ${proximo}`, color: 'default' };
}

function Paso({ numero, titulo, children }) {
  return (
    <Box component="li" sx={{ display: 'flex', gap: 2, listStyle: 'none' }}>
      <Box
        aria-hidden
        sx={{
          width: 36,
          height: 36,
          flexShrink: 0,
          display: 'grid',
          placeItems: 'center',
          borderRadius: 1,
          fontWeight: 800,
          bgcolor: 'primary.main',
          color: 'primary.contrastText',
        }}
      >
        {numero}
      </Box>
      <Box sx={{ minWidth: 0 }}>
        <Typography variant="h3" sx={{ mb: 1 }}>
          {titulo}
        </Typography>
        {children}
      </Box>
    </Box>
  );
}

export default function Egresados() {
  const [mes] = useState(() => new Date().getMonth());
  const recepcion = textoRecepcion(mes);

  return (
    <>
      <PageHeader
        titulo="Egresados"
        antetitulo="Alumnos"
        descripcion="Cómo solicitar tu título y compartir las fotos del acto de colación."
      >
        <Button variant="contained" endIcon={<OpenInNewIcon />} href={ENLACES.solicitudTitulo} target="_blank" rel="noopener noreferrer">
          Completar solicitud de título
        </Button>
      </PageHeader>

      <Seccion>
        <Box sx={{ display: 'grid', gap: { xs: 4, md: 6 }, alignItems: 'start', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1.5fr) minmax(0, 1fr)' } }}>
          <Box>
            <EncabezadoSeccion antetitulo="Trámite de título" titulo="Cómo pedir tu título" sx={{ mb: 3 }} />
            <Box component="ol" sx={{ m: 0, p: 0, display: 'grid', gap: 3 }}>
              <Paso numero={1} titulo="Completá el formulario de solicitud">
                <Typography sx={{ color: 'text.secondary', lineHeight: 1.6, mb: 1.5 }}>
                  La solicitud de título se hace en línea, con un formulario.
                </Typography>
                <Button variant="outlined" size="small" endIcon={<OpenInNewIcon />} href={ENLACES.solicitudTitulo} target="_blank" rel="noopener noreferrer">
                  Ir al formulario
                </Button>
              </Paso>
              <Paso numero={2} titulo="Presentá la documentación en Bedelía">
                <Box component="ul" sx={{ m: 0, pl: 2.5, display: 'grid', gap: 0.75 }}>
                  {DOCUMENTACION.map((documento) => (
                    <li key={documento}>
                      <Typography sx={{ lineHeight: 1.55 }}>{documento}</Typography>
                    </li>
                  ))}
                </Box>
              </Paso>
            </Box>
            <Alert severity="warning" variant="outlined" sx={{ mt: 3 }}>
              El trámite se inicia solo con toda la documentación completa.
            </Alert>
          </Box>

          <Paper variant="outlined" sx={{ p: 3, backgroundImage: 'none' }}>
            <Typography variant="h3" sx={{ mb: 1 }}>
              Cuándo presentarla
            </Typography>
            <Typography sx={{ mb: 1.5, lineHeight: 1.55 }}>
              Las solicitudes se reciben únicamente en <strong>marzo</strong> y <strong>agosto</strong>.
            </Typography>
            <Chip label={recepcion.etiqueta} color={recepcion.color} size="small" />
            <Typography variant="h3" sx={{ mt: 3, mb: 1 }}>
              Cuánto tarda
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
              Desde el inicio hasta la entrega pasan como mínimo <strong>10 meses</strong>: la GOTYL envía los títulos en blanco y el número de resolución de validez nacional, el instituto los confecciona y luego se elevan al Ministerio de Educación para su legalización.
            </Typography>
          </Paper>
        </Box>
      </Seccion>

      <Seccion alterna>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 3 }}>
          <PhotoCameraOutlinedIcon sx={{ fontSize: 44, color: 'secondary.main' }} aria-hidden />
          <Box sx={{ flexGrow: 1, flexBasis: 320 }}>
            <Typography variant="h2" sx={{ fontSize: { md: '1.7rem' } }}>
              Fotos del acto de colación
            </Typography>
            <Typography sx={{ mt: 0.75, color: 'text.secondary' }}>
              ¿Tenés fotos del acto? Compartilas con la comunidad a través del formulario.
            </Typography>
          </Box>
          <Button variant="contained" color="secondary" endIcon={<OpenInNewIcon />} href={ENLACES.fotosColacion} target="_blank" rel="noopener noreferrer">
            Subir fotos
          </Button>
        </Box>
      </Seccion>
    </>
  );
}

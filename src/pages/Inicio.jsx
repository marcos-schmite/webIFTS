import { Box, Button, Card, CardActionArea, CardContent, CardMedia, Chip, Container, Typography } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import EventNoteOutlinedIcon from '@mui/icons-material/EventNoteOutlined';
import HowToRegOutlinedIcon from '@mui/icons-material/HowToRegOutlined';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { Link as LinkRouter } from 'react-router-dom';
import Beneficios from '../components/Beneficios.jsx';
import Galeria from '../components/Galeria.jsx';
import Hero from '../components/Hero.jsx';
import Seccion, { EncabezadoSeccion } from '../components/Seccion.jsx';
import { LISTA_CARRERAS } from '../data/carreras.js';
import { PERIODO_HORARIOS } from '../data/horarios.js';
import { CICLO_INGRESO, ETAPAS_INGRESO, estadoDeEtapa, formatearFecha, textoFechas } from '../data/ingreso.js';
import { ARCHIVOS, MESAS_EXAMEN, RUTAS } from '../data/sitio.js';
import useTituloPagina from '../hooks/useTituloPagina.js';

function textoPreinscripcion() {
  const preinscripcion = ETAPAS_INGRESO[0];
  const estado = estadoDeEtapa(preinscripcion);
  if (estado === 'abierta') return `Preinscripción abierta hasta el ${formatearFecha(preinscripcion.hasta)}.`;
  if (estado === 'proxima') return `La preinscripción abre el ${formatearFecha(preinscripcion.desde)}.`;
  return 'Conocé los pasos y las fechas para ingresar.';
}

function TarjetaNovedad({ to, color, icono: Icono, antetitulo, titulo, texto }) {
  return (
    <Card elevation={0} sx={{ bgcolor: color, color: '#ffffff', backgroundImage: 'none' }}>
      <CardActionArea component={LinkRouter} to={to} sx={{ height: '100%', p: { xs: 2.5, md: 3.5 }, display: 'flex', alignItems: 'center', gap: 2 }}>
        <Icono sx={{ fontSize: { xs: 30, md: 40 }, flexShrink: 0, opacity: 0.9 }} aria-hidden />
        <Box sx={{ flexGrow: 1, minWidth: 0 }}>
          <Typography variant="overline" component="p" sx={{ opacity: 0.85, lineHeight: 1.5 }}>
            {antetitulo}
          </Typography>
          <Typography component="h2" sx={{ fontWeight: 800, fontSize: { xs: '1.2rem', md: '1.4rem' }, lineHeight: 1.25 }}>
            {titulo}
          </Typography>
          <Typography variant="body2" sx={{ mt: 0.75, opacity: 0.92 }}>
            {texto}
          </Typography>
        </Box>
        <ArrowForwardIcon sx={{ flexShrink: 0 }} aria-hidden />
      </CardActionArea>
    </Card>
  );
}

// Accesos destacados, como los dos botones del inicio del sitio anterior.
function Novedades() {
  return (
    <Box component="section" aria-label="Novedades" sx={{ bgcolor: 'background.paper', borderBottom: '1px solid', borderColor: 'divider' }}>
      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 4 }, display: 'grid', gap: 2.5, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
        <TarjetaNovedad
          to={RUTAS.preingreso}
          color="#3264be"
          icono={HowToRegOutlinedIcon}
          antetitulo={`Ingreso ${CICLO_INGRESO}`}
          titulo="¿Querés estudiar con nosotros? Preinscribite"
          texto={textoPreinscripcion()}
        />
        <TarjetaNovedad
          to={RUTAS.calendario}
          color="#0f7f0f"
          icono={CalendarMonthOutlinedIcon}
          antetitulo="Alumnos regulares"
          titulo={`Mesas de exámenes · ${MESAS_EXAMEN.periodo}`}
          texto="Consultá los llamados de tu carrera o plan."
        />
      </Container>
    </Box>
  );
}

function AvisoHorarios() {
  return (
    <Box component="section" aria-label="Horarios del cuatrimestre" sx={{ bgcolor: 'background.default', borderTop: '1px solid', borderColor: 'divider' }}>
      <Container maxWidth="lg" sx={{ py: 3, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2 }}>
        <EventNoteOutlinedIcon sx={{ color: 'secondary.main', fontSize: 32 }} aria-hidden />
        <Box sx={{ flexGrow: 1, minWidth: 240 }}>
          <Typography variant="h3" component="h2">
            Horarios {PERIODO_HORARIOS}
          </Typography>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            Consultá la grilla por división y año, o descargá el PDF oficial.
          </Typography>
        </Box>
        <Button variant="contained" color="secondary" component={LinkRouter} to={RUTAS.regulares}>
          Ver horarios
        </Button>
        <Button variant="outlined" color="secondary" endIcon={<OpenInNewIcon />} href={ARCHIVOS.horarios} target="_blank" rel="noopener noreferrer">
          PDF oficial
        </Button>
      </Container>
    </Box>
  );
}

function Carreras() {
  return (
    <Seccion alterna>
      <EncabezadoSeccion
        antetitulo="Oferta académica"
        titulo="Dos tecnicaturas superiores con título oficial"
        descripcion="Cursada de lunes a viernes, de 17:50 a 22:10, en modalidad mixta con clases presenciales y virtuales."
      />
      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
        {LISTA_CARRERAS.map((carrera) => (
          <Card key={carrera.id} variant="outlined" sx={{ backgroundImage: 'none' }}>
            <CardActionArea component={LinkRouter} to={carrera.ruta} sx={{ height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'stretch' }}>
              <CardMedia component="img" image={carrera.imagen} alt={carrera.imagenAlt} loading="lazy" sx={{ height: { xs: 190, md: 240 } }} />
              <CardContent sx={{ p: 3, flexGrow: 1 }}>
                <Typography variant="h3" sx={{ fontSize: '1.3rem', mb: 1 }}>
                  {carrera.titulo}
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6, mb: 2 }}>
                  {carrera.resumen}
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1 }}>
                  <Chip size="small" label={carrera.duracion} />
                  <Chip size="small" label={`${carrera.horas} horas`} />
                  <Box sx={{ ml: 'auto', display: 'inline-flex', alignItems: 'center', gap: 0.5, fontWeight: 700, color: `${carrera.color}.main` }}>
                    Ver carrera <ArrowForwardIcon fontSize="small" aria-hidden />
                  </Box>
                </Box>
              </CardContent>
            </CardActionArea>
          </Card>
        ))}
      </Box>
    </Seccion>
  );
}

function ComoIngresar() {
  return (
    <Seccion alterna>
      <EncabezadoSeccion antetitulo={`Ingreso ${CICLO_INGRESO}`} titulo="¿Cómo ingresar?" descripcion="El requisito es tener el nivel medio aprobado. Estos son los pasos." />
      <Box component="ol" sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)', lg: 'repeat(5, 1fr)' }, listStyle: 'none', m: 0, p: 0 }}>
        {ETAPAS_INGRESO.map((paso, i) => (
          <Box component="li" key={paso.id} sx={{ borderTop: '3px solid', borderColor: i === 0 ? 'secondary.main' : 'primary.main', pt: 1.5 }}>
            <Typography sx={{ fontWeight: 800, fontSize: '1.5rem', color: 'text.secondary', lineHeight: 1.2, fontVariantNumeric: 'tabular-nums' }}>
              {i + 1}
            </Typography>
            <Typography variant="h3" sx={{ mt: 0.5, mb: 0.75 }}>
              {paso.titulo}
            </Typography>
            <Typography variant="body2" sx={{ fontWeight: 700, mb: 0.5 }}>
              {textoFechas(paso)}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
              {paso.resumen}
            </Typography>
          </Box>
        ))}
      </Box>
      <Button variant="contained" size="large" component={LinkRouter} to={RUTAS.preingreso} endIcon={<ArrowForwardIcon />} sx={{ mt: 4 }}>
        Ver fechas y requisitos
      </Button>
    </Seccion>
  );
}

export default function Inicio() {
  useTituloPagina();

  return (
    <>
      <Novedades />
      <Beneficios />
      <Hero />
      <Galeria />
      <Carreras />
      <AvisoHorarios />
      <ComoIngresar />
    </>
  );
}

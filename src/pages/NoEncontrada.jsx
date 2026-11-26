import { Box, Button, ButtonBase, Container, Paper, Typography } from '@mui/material';
import CalendarMonthOutlinedIcon from '@mui/icons-material/CalendarMonthOutlined';
import EventNoteOutlinedIcon from '@mui/icons-material/EventNoteOutlined';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import HowToRegOutlinedIcon from '@mui/icons-material/HowToRegOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';
import SchoolOutlinedIcon from '@mui/icons-material/SchoolOutlined';
import SearchIcon from '@mui/icons-material/Search';
import { Link as LinkRouter, useLocation } from 'react-router-dom';
import { CICLO_INGRESO } from '../data/ingreso.js';
import { RUTAS } from '../data/sitio.js';

const ATAJOS = [
  { etiqueta: `Ingreso ${CICLO_INGRESO}`, detalle: 'Fechas y pasos para inscribirte', to: RUTAS.preingreso, icono: HowToRegOutlinedIcon },
  { etiqueta: 'Carreras', detalle: 'Análisis de Sistemas e Higiene y Seguridad', to: RUTAS.oferta, icono: SchoolOutlinedIcon },
  { etiqueta: 'Horarios de cursada', detalle: 'Por división y año', to: RUTAS.regulares, icono: EventNoteOutlinedIcon },
  { etiqueta: 'Mesas de exámenes', detalle: 'Llamados vigentes', to: RUTAS.calendario, icono: CalendarMonthOutlinedIcon },
  { etiqueta: 'Docentes', detalle: 'Autoridades y cuerpo docente', to: RUTAS.docentes, icono: GroupsOutlinedIcon },
  { etiqueta: 'Contacto', detalle: 'Dirección, teléfono y correo', to: RUTAS.contacto, icono: EmailOutlinedIcon },
];

export default function NoEncontrada() {
  const { pathname } = useLocation();

  return (
    <Container maxWidth="md" sx={{ py: { xs: 6, md: 10 } }}>
      <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 7 } }}>
        <Typography
          aria-hidden
          sx={(t) => ({
            fontSize: 'clamp(5.5rem, 3rem + 12vw, 10rem)',
            fontWeight: 900,
            lineHeight: 1,
            letterSpacing: '-0.05em',
            backgroundImage: 'linear-gradient(135deg, #3264be 0%, #0f7f0f 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
            ...t.applyStyles('dark', { backgroundImage: 'linear-gradient(135deg, #92b4f5 0%, #66d166 100%)' }),
          })}
        >
          404
        </Typography>
        <Typography variant="h1" sx={{ mt: 2, mb: 1.5 }}>
          No encontramos esta página
        </Typography>
        <Typography sx={{ color: 'text.secondary', maxWidth: 560, mx: 'auto', lineHeight: 1.6 }}>
          La dirección{' '}
          <Box component="code" sx={{ px: 0.75, py: 0.25, borderRadius: 1, bgcolor: 'action.hover', fontSize: '0.9em', overflowWrap: 'anywhere' }}>
            {pathname}
          </Box>{' '}
          no existe o cambió de lugar. Probá con alguno de estos accesos o buscá lo que necesitás.
        </Typography>
        <Box sx={{ mt: 3.5, display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 1.5, '& > *': { width: { xs: '100%', sm: 'auto' } } }}>
          <Button variant="contained" size="large" component={LinkRouter} to={RUTAS.inicio} startIcon={<HomeOutlinedIcon />}>
            Ir al inicio
          </Button>
          <Button variant="outlined" size="large" startIcon={<SearchIcon />} onClick={() => window.dispatchEvent(new Event('ifts:abrir-buscador'))}>
            Buscar en el sitio
          </Button>
        </Box>
      </Box>

      <Box component="nav" aria-label="Accesos útiles" sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, 1fr)' } }}>
        {ATAJOS.map(({ etiqueta, detalle, to, icono: Icono }) => (
          <Paper key={to} variant="outlined" sx={{ backgroundImage: 'none', overflow: 'hidden' }}>
            <ButtonBase
              component={LinkRouter}
              to={to}
              sx={{ width: '100%', p: 2.25, display: 'flex', justifyContent: 'flex-start', gap: 1.5, textAlign: 'left', '&:hover': { bgcolor: 'action.hover' } }}
            >
              <Icono color="secondary" aria-hidden />
              <Box sx={{ minWidth: 0 }}>
                <Typography sx={{ fontWeight: 700 }}>{etiqueta}</Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {detalle}
                </Typography>
              </Box>
            </ButtonBase>
          </Paper>
        ))}
      </Box>
    </Container>
  );
}

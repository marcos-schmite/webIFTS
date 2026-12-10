import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Alert,
  Box,
  Button,
  Card,
  CardActionArea,
  CardContent,
  Chip,
  Link,
  Paper,
  Typography,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import DownloadOutlinedIcon from '@mui/icons-material/DownloadOutlined';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { Link as LinkRouter } from 'react-router-dom';
import PageHeader from '../components/PageHeader.jsx';
import Seccion, { EncabezadoSeccion } from '../components/Seccion.jsx';
import VideoYoutube from '../components/VideoYoutube.jsx';
import { LISTA_CARRERAS } from '../data/carreras.js';
import { CICLO_INGRESO, ETAPAS_INGRESO, RECESO, estadoDeEtapa, fechaDeHoy, formatearFecha, textoFechas } from '../data/ingreso.js';
import { ARCHIVOS, CONTACTO, ENLACES, VIDEOS } from '../data/sitio.js';

const ESTADOS = {
  abierta: { etiqueta: 'Abierta ahora', color: 'primary', variante: 'filled' },
  proxima: { etiqueta: 'Próximamente', color: 'secondary', variante: 'outlined' },
  finalizada: { etiqueta: 'Finalizada', color: 'default', variante: 'outlined' },
};

const DOCUMENTACION_SIU = [
  'DNI.',
  'Título o documentación que acredite el secundario completo.',
  'Datos personales y un correo electrónico que revises seguido.',
];

// Botones que aparecen al abrir cada paso del camino de ingreso (por id de ETAPAS_INGRESO).
const ACCIONES = {
  preinscripcion: [{ texto: 'Ir al SIU Guaraní', href: ENLACES.siuPreinscripcion, variante: 'contained' }],
  documentacion: [
    { texto: 'Completar legajo digital', href: ENLACES.legajoDigital, variante: 'contained' },
    { texto: 'Ir al turnero', href: ENLACES.turnero, variante: 'contained' },
    { texto: 'Descargar ficha de inscripción', href: ARCHIVOS.fichaInscripcion, variante: 'outlined', descarga: true },
  ],
  curso: [{ texto: 'Entrar al curso de preingreso', href: ENLACES.cursoPreingreso, variante: 'contained' }],
  examen: [{ texto: 'Entrar al aula del examen', href: ENLACES.cursoPreingreso, variante: 'contained' }],
};

const TENE_EN_CUENTA = [
  'Solo podés preinscribirte en una carrera.',
  'Revisá el horario y la modalidad antes de terminar.',
  'Si te preinscribiste en otro cuatrimestre y no cursaste, tenés que anular esa preinscripción antes de hacer una nueva.',
];

// Lo que va en la carpeta de tres solapas (página 2 de la ficha de inscripción).
const CARPETA = [
  'La ficha de inscripción impresa, completa con letra clara y firmada.',
  'Dos fotos 4 × 4 cm.',
  'Fotocopia del DNI.',
  'Fotocopia del título secundario.',
];

const PREGUNTAS = [
  {
    pregunta: '¿Es obligatorio hacer el curso de preingreso?',
    respuesta: 'No, es optativo. Igual te recomendamos recorrer los contenidos y hacer las actividades, porque te ayudan a prepararte para el examen.',
  },
  {
    pregunta: '¿El examen es presencial?',
    respuesta: 'Sí. Es obligatorio, se rinde en el instituto donde te preinscribiste, dura 90 minutos y tenés un solo intento.',
  },
  {
    pregunta: '¿Cuándo recibo el acceso al curso?',
    respuesta: 'Cuando completes bien la preinscripción, te llegan las instrucciones por correo. La matriculación al aula virtual se hace cada tres días hábiles.',
  },
  {
    pregunta: '¿Cómo se asignan las vacantes?',
    respuesta: 'Por orden de mérito, según el puntaje obtenido y las vacantes disponibles. El instituto te indica los pasos para confirmar tu vacante.',
  },
  {
    pregunta: '¿Qué hago si tengo problemas con el SIU Guaraní?',
    respuesta: `Para consultas sobre el acceso al SIU o al aula virtual, escribí a ${CONTACTO.emailPreingreso}.`,
  },
];

const irAPasos = () => document.getElementById('pasos')?.scrollIntoView({ behavior: 'smooth', block: 'start' });

function ListaSimple({ items }) {
  return (
    <Box component="ul" sx={{ m: 0, pl: 2.5, display: 'grid', gap: 0.75 }}>
      {items.map((item) => (
        <li key={item}>
          <Typography sx={{ lineHeight: 1.5 }}>{item}</Typography>
        </li>
      ))}
    </Box>
  );
}

// Cada paso es un acordeón: cerrado muestra el número, el título y el estado; abierto, las
// fechas, qué hay que hacer y los botones del paso.
function PasoIngreso({ etapa, numero, hoy }) {
  const estado = ESTADOS[estadoDeEtapa(etapa, hoy)];
  const abierta = estado?.etiqueta === 'Abierta ahora';
  const acciones = ACCIONES[etapa.id] ?? [];

  return (
    <Box component="li">
      <Accordion variant="outlined" disableGutters sx={{ borderRadius: 1, backgroundImage: 'none', '&::before': { display: 'none' } }}>
        <AccordionSummary
          expandIcon={<ExpandMoreIcon />}
          sx={{ px: { xs: 2, sm: 2.5, md: 3 }, py: { xs: 1, sm: 1.5 }, '& .MuiAccordionSummary-content': { my: 0.5, minWidth: 0 } }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1.5, sm: 2 }, minWidth: 0, flexGrow: 1 }}>
            <Box
              aria-hidden
              sx={{
                width: { xs: 34, sm: 40 },
                height: { xs: 34, sm: 40 },
                flexShrink: 0,
                display: 'grid',
                placeItems: 'center',
                borderRadius: 1,
                fontWeight: 800,
                fontSize: '1.1rem',
                bgcolor: abierta ? 'primary.main' : 'action.selected',
                color: abierta ? 'primary.contrastText' : 'text.primary',
              }}
            >
              {numero}
            </Box>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1, minWidth: 0, flexGrow: 1, mr: 1 }}>
              <Typography variant="h3" component="h3">
                {etapa.titulo}
              </Typography>
              {etapa.nota && <Chip size="small" label={etapa.nota} variant="outlined" color="secondary" />}
              {estado && <Chip size="small" label={estado.etiqueta} color={estado.color} variant={estado.variante} sx={{ ml: { sm: 'auto' } }} />}
            </Box>
          </Box>
        </AccordionSummary>
        {/* En el celular el texto usa todo el ancho; desde tablet queda alineado con el título. */}
        <AccordionDetails sx={{ pt: 0, pb: { xs: 2.5, md: 3 }, pr: { xs: 2, sm: 2.5, md: 3 }, pl: { xs: 2, sm: 9, md: 9.5 } }}>
          <Typography variant="body2" sx={{ fontWeight: 700, mb: 1 }}>
            {textoFechas(etapa)}
          </Typography>
          {etapa.pasos ? (
            <Box component="ol" sx={{ m: 0, pl: 2.5, display: 'grid', gap: 0.75, maxWidth: '80ch' }}>
              {etapa.pasos.map((paso) => (
                <li key={paso}>
                  <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
                    {paso}
                  </Typography>
                </li>
              ))}
            </Box>
          ) : (
            <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.65, maxWidth: '80ch' }}>
              {etapa.detalle}
            </Typography>
          )}
          {acciones.length > 0 && (
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5, mt: 2 }}>
              {acciones.map((accion) => (
                <Button
                  key={accion.texto}
                  size="small"
                  variant={accion.variante}
                  href={accion.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  startIcon={accion.descarga ? <DownloadOutlinedIcon /> : undefined}
                  endIcon={accion.descarga ? undefined : <OpenInNewIcon />}
                >
                  {accion.texto}
                </Button>
              ))}
            </Box>
          )}
        </AccordionDetails>
      </Accordion>
    </Box>
  );
}

function TarjetaPaso({ numero, titulo, children }) {
  return (
    <Paper component="li" variant="outlined" sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 1.5, backgroundImage: 'none' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box
          aria-hidden
          sx={{
            width: 34,
            height: 34,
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
        <Typography variant="h3" component="h3">
          {titulo}
        </Typography>
      </Box>
      {children}
    </Paper>
  );
}

export default function Preingreso() {
  const hoy = fechaDeHoy();
  const preinscripcion = ETAPAS_INGRESO[0];
  const preinscripcionAbierta = estadoDeEtapa(preinscripcion, hoy) === 'abierta';
  const cicloTerminado = ETAPAS_INGRESO.every((etapa) => !['abierta', 'proxima'].includes(estadoDeEtapa(etapa, hoy)));

  return (
    <>
      <PageHeader
        titulo={`Ingreso ${CICLO_INGRESO}`}
        antetitulo="Ingresantes · Tu futuro empieza acá"
        descripcion="¿Querés estudiar una tecnicatura superior? Te acompañamos paso a paso para que sepas qué hacer, cuándo hacerlo y dónde consultar."
      >
        <Button variant="contained" size="large" endIcon={<OpenInNewIcon />} href={ENLACES.siuPreinscripcion} target="_blank" rel="noopener noreferrer">
          Comenzar preinscripción
        </Button>
        <Button variant="outlined" size="large" onClick={irAPasos}>
          Conocer los pasos
        </Button>
      </PageHeader>

      <Seccion>
        {preinscripcionAbierta && (
          <Alert severity="success" sx={{ mb: 4 }}>
            La preinscripción {CICLO_INGRESO} está abierta hasta el {formatearFecha(preinscripcion.hasta)}.
          </Alert>
        )}
        {cicloTerminado && (
          <Alert severity="info" sx={{ mb: 4 }}>
            Las etapas del ingreso {CICLO_INGRESO} ya finalizaron. Para consultas, escribí a{' '}
            <Link href={`mailto:${CONTACTO.emailInscripciones}`}>{CONTACTO.emailInscripciones}</Link>.
          </Alert>
        )}
        <EncabezadoSeccion antetitulo="Turno noche" titulo="Elegí tu carrera" descripcion="En el IFTS 19 podés estudiar cualquiera de las dos tecnicaturas en turno noche." />
        <Box sx={{ display: 'grid', gap: 2.5, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
          {LISTA_CARRERAS.map((carrera) => (
            <Card key={carrera.id} variant="outlined" sx={{ backgroundImage: 'none' }}>
              <CardActionArea component={LinkRouter} to={carrera.ruta} sx={{ height: '100%' }}>
                <CardContent sx={{ p: 3 }}>
                  <Chip size="small" label="Turno noche" color={carrera.color} variant="outlined" sx={{ mb: 1.5 }} />
                  <Typography variant="h3" sx={{ mb: 1 }}>
                    {carrera.titulo}
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6, mb: 1.5 }}>
                    {carrera.resumen}
                  </Typography>
                  <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5, fontWeight: 700, color: `${carrera.color}.main` }}>
                    Ver la carrera <ArrowForwardIcon fontSize="small" aria-hidden />
                  </Box>
                </CardContent>
              </CardActionArea>
            </Card>
          ))}
        </Box>
      </Seccion>

      <Seccion alterna id="pasos" sx={{ scrollMarginTop: 72 }}>
        <EncabezadoSeccion
          antetitulo="Paso a paso"
          titulo={`Tu camino para ingresar en ${CICLO_INGRESO}`}
          descripcion="Abrí cada paso para ver las fechas y qué tenés que hacer."
        />
        <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 2 }}>
          {ETAPAS_INGRESO.map((etapa, i) => (
            <PasoIngreso key={etapa.id} etapa={etapa} numero={i + 1} hoy={hoy} />
          ))}
        </Box>
        <Box sx={{ display: 'grid', gap: 1.5, mt: 3 }}>
          <Alert severity="warning">
            <strong>El curso es optativo, pero el examen es obligatorio y presencial.</strong> Aprovechá el curso para llegar mejor preparado.
          </Alert>
          <Alert severity="info" variant="outlined">
            Receso escolar: del {formatearFecha(RECESO.desde)} al {formatearFecha(RECESO.hasta)}.
          </Alert>
          <Alert severity="info" variant="outlined">
            Usá un correo electrónico donde figuren tu nombre y apellido, y guardá tus usuarios y contraseñas para entrar más rápido sin tener que blanquearlas.
          </Alert>
        </Box>
      </Seccion>

      <Seccion>
        <EncabezadoSeccion antetitulo="SIU Guaraní" titulo="¿Cómo hago la preinscripción?" />
        <Box sx={{ display: 'grid', gap: 2.5, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
          <Paper variant="outlined" sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 1.5, backgroundImage: 'none' }}>
            <Typography variant="h3">Si es tu primera vez</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6, flexGrow: 1 }}>
              Creá tu usuario en el SIU Guaraní, completá los datos, elegí la carrera y descargá el comprobante de preinscripción.
            </Typography>
            <Button variant="contained" endIcon={<OpenInNewIcon />} href={ENLACES.siuPreinscripcion} target="_blank" rel="noopener noreferrer" sx={{ alignSelf: 'flex-start' }}>
              Ir al SIU Guaraní
            </Button>
          </Paper>
          <Paper variant="outlined" sx={{ p: 3, display: 'flex', flexDirection: 'column', gap: 1.5, backgroundImage: 'none' }}>
            <Typography variant="h3">Si ya tenés usuario</Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6, flexGrow: 1 }}>
              Entrá al portal de alumnos con tus datos de acceso y hacé la preinscripción desde ahí.
            </Typography>
            <Button variant="outlined" endIcon={<OpenInNewIcon />} href={ENLACES.siuGuarani} target="_blank" rel="noopener noreferrer" sx={{ alignSelf: 'flex-start' }}>
              Portal de alumnos
            </Button>
          </Paper>
        </Box>
        <Box sx={{ mt: 2.5, display: 'grid', gap: 2.5, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
          <Paper variant="outlined" sx={{ p: 3, backgroundImage: 'none' }}>
            <Typography variant="h3" sx={{ mb: 1.5 }}>
              Qué necesitás tener a mano
            </Typography>
            <ListaSimple items={DOCUMENTACION_SIU} />
            <Typography variant="body2" sx={{ mt: 2, color: 'text.secondary' }}>
              Si tenés más de 25 años y no terminaste el secundario, consultá a{' '}
              <Link href={`mailto:${CONTACTO.emailPreingreso}`}>{CONTACTO.emailPreingreso}</Link>.
            </Typography>
          </Paper>
          <Paper variant="outlined" sx={{ p: 3, backgroundImage: 'none' }}>
            <Typography variant="h3" sx={{ mb: 1.5 }}>
              Tené en cuenta
            </Typography>
            <ListaSimple items={TENE_EN_CUENTA} />
          </Paper>
        </Box>
      </Seccion>

      <Seccion alterna id="despues" sx={{ scrollMarginTop: 72 }}>
        <EncabezadoSeccion
          antetitulo="Después de preinscribirte"
          titulo="Legajo, turnero y carpeta"
          descripcion="Cuando te preinscribís, el Gobierno de la Ciudad te da de alta en el aula virtual y el instituto te manda un correo con estos tres pasos."
        />
        <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 2.5, gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' } }}>
          <TarjetaPaso numero={1} titulo="Completá el legajo digital">
            <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6, flexGrow: 1 }}>
              Cargá tus datos en el formulario del legajo digital.
            </Typography>
            <Button variant="contained" endIcon={<OpenInNewIcon />} href={ENLACES.legajoDigital} target="_blank" rel="noopener noreferrer" sx={{ alignSelf: 'flex-start' }}>
              Completar legajo digital
            </Button>
          </TarjetaPaso>
          <TarjetaPaso numero={2} titulo="Completá el turnero">
            <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6, flexGrow: 1 }}>
              Completá también el formulario del turnero.
            </Typography>
            <Button variant="contained" endIcon={<OpenInNewIcon />} href={ENLACES.turnero} target="_blank" rel="noopener noreferrer" sx={{ alignSelf: 'flex-start' }}>
              Ir al turnero
            </Button>
          </TarjetaPaso>
          <TarjetaPaso numero={3} titulo="Llevá tu carpeta">
            <Typography variant="body2" sx={{ color: 'text.secondary', lineHeight: 1.6 }}>
              Llevá al instituto una carpeta de tres solapas con:
            </Typography>
            <Box sx={{ flexGrow: 1 }}>
              <ListaSimple items={CARPETA} />
            </Box>
            <Button variant="outlined" startIcon={<DownloadOutlinedIcon />} href={ARCHIVOS.fichaInscripcion} target="_blank" rel="noopener noreferrer" sx={{ alignSelf: 'flex-start' }}>
              Descargar ficha de inscripción
            </Button>
          </TarjetaPaso>
        </Box>
        <Alert severity="info" variant="outlined" sx={{ mt: 3 }}>
          ¿No te llegó el correo? Revisá la carpeta de correo no deseado o escribí a{' '}
          <Link href={`mailto:${CONTACTO.emailInscripciones}`}>{CONTACTO.emailInscripciones}</Link>.
        </Alert>
      </Seccion>

      <Seccion>
        <EncabezadoSeccion antetitulo="Dudas" titulo="Preguntas frecuentes" />
        <Box>
          {PREGUNTAS.map(({ pregunta, respuesta }) => (
            <Accordion key={pregunta} variant="outlined" sx={{ '&:not(:last-of-type)': { borderBottom: 0 } }}>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography sx={{ fontWeight: 700 }}>{pregunta}</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography sx={{ color: 'text.secondary', lineHeight: 1.6 }}>{respuesta}</Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </Seccion>

      <Seccion alterna>
        <EncabezadoSeccion antetitulo="De un vistazo" titulo={`Guía visual del ingreso ${CICLO_INGRESO}`} />
        <Box component="figure" sx={{ m: 0 }}>
          <Box
            component="img"
            src={ARCHIVOS.guiaIngreso}
            alt={`Infografía con los pasos para ingresar al IFTS 19 en ${CICLO_INGRESO}: preinscripción, elección de carrera, curso optativo, examen presencial y confirmación de vacante`}
            loading="lazy"
            sx={{ width: '100%', height: 'auto', display: 'block', borderRadius: 2, border: '1px solid', borderColor: 'divider', bgcolor: '#ffffff' }}
          />
          <Button component="a" href={ARCHIVOS.guiaIngreso} target="_blank" rel="noopener noreferrer" endIcon={<OpenInNewIcon />} sx={{ mt: 1.5 }}>
            Abrir la imagen en tamaño completo
          </Button>
        </Box>
      </Seccion>

      <Seccion>
        <EncabezadoSeccion antetitulo="Tutoriales" titulo="Mirá cómo se hace" />
        <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
          <VideoYoutube {...VIDEOS.preinscripcion} />
          <VideoYoutube {...VIDEOS.aulaVirtual} />
        </Box>
        <Button href={ENLACES.formacionTecnica} target="_blank" rel="noopener noreferrer" endIcon={<OpenInNewIcon />} sx={{ mt: 2.5 }}>
          Más información: Formación Técnica Superior en la Ciudad
        </Button>
      </Seccion>

      <Seccion alterna>
        <EncabezadoSeccion antetitulo="Consultas" titulo="¿Necesitás ayuda?" />
        <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
          {[
            { titulo: 'Sobre el proceso, el SIU y el aula virtual', email: CONTACTO.emailPreingreso },
            { titulo: 'Consultas al IFTS 19', email: CONTACTO.emailInscripciones },
          ].map(({ titulo, email }) => (
            <Paper key={email} variant="outlined" sx={{ p: 2.5, display: 'flex', gap: 1.5, backgroundImage: 'none' }}>
              <EmailOutlinedIcon color="secondary" aria-hidden />
              <Box sx={{ minWidth: 0 }}>
                <Typography variant="h4" component="p">
                  {titulo}
                </Typography>
                <Link href={`mailto:${email}`} sx={{ overflowWrap: 'anywhere' }}>
                  {email}
                </Link>
              </Box>
            </Paper>
          ))}
        </Box>
      </Seccion>
    </>
  );
}

import { Box } from '@mui/material';

// Nombre de la carrera que se acorta en pantallas chicas ("Sistemas", "Higiene").
export default function NombreCarrera({ carrera }) {
  return (
    <>
      <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
        {carrera.nombreCorto}
      </Box>
      <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
        {carrera.nombreMinimo}
      </Box>
    </>
  );
}

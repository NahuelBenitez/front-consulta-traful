// src/pages/Home.jsx
import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Articulos from './Articulos';
import ListaSelect from '../components/ListaSelect';
import MedicamentoInput from '../components/MedicamentoInput';
import { Box, Stack, Container } from '@mui/material';

const Home = () => {
  const [listaSeleccionada, setListaSeleccionada] = useState('');
  const [medicamento, setMedicamento] = useState('');

  return (
    <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      {/* Contenido principal */}
      <Container maxWidth="md" sx={{ mt: 2 }}>
        <Stack spacing={2}>
          <ListaSelect
            value={listaSeleccionada}
            onChange={(e) => setListaSeleccionada(e.target.value)}
          />

          <MedicamentoInput
            value={medicamento}
            onChange={(e) => setMedicamento(e.target.value)}
          />
        </Stack>
      </Container>

      {/* Tabla de artículos */}
      <Box sx={{ flex: 1 }}>
        <Articulos />
      </Box>
    </Box>
  );
};

export default Home;

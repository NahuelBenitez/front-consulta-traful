// src/pages/Home.jsx
import React from 'react';
import Navbar from '../components/Navbar';
import Articulos from './Articulos';
import { Box } from '@mui/material';

const Home = () => {
  return (
    <Box sx={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Navbar opcional - si lo necesitas */}
      {/* <Navbar /> */}
      
      {/* Componente Articulos que ocupa toda la pantalla */}
      <Articulos />
    </Box>
  );
};

export default Home;
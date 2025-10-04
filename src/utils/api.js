// src/utils/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://back-consulta.onrender.com/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Función específica para obtener los artículos
export const getArticulos = async () => {
  try {
    const response = await api.get('/articulos');
    return response.data.articulos; // solo devolvemos el array de artículos
  } catch (error) {
    console.error('Error al obtener artículos:', error);
    throw error;
  }
};

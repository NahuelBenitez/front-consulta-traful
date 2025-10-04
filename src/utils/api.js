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

export const getListas = async () => {
  try {
    const response = await api.get('/listas');
    const data = response.data;

    // Ya que la API devuelve directamente un array:
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error('Error al obtener listas:', error);
    return [];
  }
};


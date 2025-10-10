
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://back-consulta.onrender.com/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getArticulos = async (page = 1, limit = 10, search = '') => {
  try {
    console.log('📡 Solicitando artículos:', { page, limit, search });
    
    const response = await api.get('/articulos', {
      params: {
        page,
        limit,
        search: search || undefined,
      },
    });

    console.log(`✅ ${response.data.articulos.length} artículos recibidos de ${response.data.total}`);
    return response.data;
    
  } catch (error) {
    console.error('❌ Error en getArticulos:', error);
    throw new Error(
      error.response?.data?.error || 
      'Error de conexión con el servidor'
    );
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
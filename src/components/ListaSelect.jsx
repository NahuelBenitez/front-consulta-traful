import { useState, useEffect } from 'react';
import { getListas } from '../utils/api';
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Typography,
  Chip,
  CircularProgress,
  Alert
} from '@mui/material';

function ListaSelect({ onListaChange, listaSeleccionada }) {
  const [listas, setListas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Cargar listas desde la API
  useEffect(() => {
    const fetchListas = async () => {
      setLoading(true);
      setError(null);
      try {
        console.log('📡 Cargando listas...');
        const data = await getListas();
        console.log('✅ Listas recibidas:', data);
        
        if (Array.isArray(data)) {
          setListas(data);
        } else {
          throw new Error('Formato de datos inválido para listas');
        }
      } catch (error) {
        console.error('❌ Error cargando listas:', error);
        setError(error.message || 'Error al cargar las listas');
      } finally {
        setLoading(false);
      }
    };

    fetchListas();
  }, []);

  const handleChange = (event) => {
    const codlis = event.target.value;
    const lista = listas.find(l => l.codlis === codlis) || null;
    onListaChange(lista);
  };

  const getPorcentajeColor = (porcentaje) => {
    const por = parseFloat(porcentaje);
    if (por >= 40) return 'error';
    if (por >= 35) return 'warning';
    return 'success';
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <CircularProgress size={20} />
        <Typography variant="body2" color="text.secondary">
          Cargando listas...
        </Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="error" sx={{ mt: 1 }}>
        {error}
      </Alert>
    );
  }

  return (
    <Box sx={{ minWidth: 300 }}>
      <FormControl fullWidth size="small">
        <InputLabel id="lista-select-label">Seleccionar Lista de Precios</InputLabel>
        <Select
          labelId="lista-select-label"
          value={listaSeleccionada?.codlis || ''}
          onChange={handleChange}
          label="Seleccionar Lista de Precios"
          renderValue={(selected) => {
            if (!selected) return 'Seleccione una lista';
            const lista = listas.find(l => l.codlis === selected);
            return lista ? lista.nomlis : 'Seleccione una lista';
          }}
        >
          <MenuItem value="">
            <em>Seleccione una lista</em>
          </MenuItem>
          {listas.map((lista) => (
            <MenuItem key={lista.codlis} value={lista.codlis}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                <Typography variant="body2">{lista.nomlis}</Typography>
                <Chip 
                  label={`${lista.porlis}%`} 
                  size="small" 
                  color={getPorcentajeColor(lista.porlis)}
                  variant="outlined"
                />
              </Box>
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      
      {listaSeleccionada && (
        <Box sx={{ mt: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
          <Typography variant="body2" color="text.secondary">
            Lista seleccionada:
          </Typography>
          <Chip 
            label={listaSeleccionada.nomlis} 
            size="small" 
            color="primary"
            onDelete={() => onListaChange(null)}
          />
          <Chip 
            label={`${listaSeleccionada.porlis}% de margen`} 
            size="small" 
            color={getPorcentajeColor(listaSeleccionada.porlis)}
            variant="outlined"
          />
        </Box>
      )}
    </Box>
  );
}

export default ListaSelect;
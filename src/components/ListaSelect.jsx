// src/components/ListaSelect.jsx
import { useEffect, useState } from 'react';
import { getListas } from '../utils/api';
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
  Box,
} from '@mui/material';

function ListaSelect({ value, onChange }) {
  const [listas, setListas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchListas = async () => {
      try {
        const data = await getListas();
        setListas(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Error cargando listas:', error);
        setListas([]);
      } finally {
        setLoading(false);
      }
    };

    fetchListas();
  }, []);

  return (
    <FormControl fullWidth size="small">
      <InputLabel id="lista-select-label">Seleccionar lista</InputLabel>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 1 }}>
          <CircularProgress size={24} />
        </Box>
      ) : (
        <Select
          labelId="lista-select-label"
          id="lista-select"
          value={value}
          label="Seleccionar lista"
          onChange={onChange}
        >
          <MenuItem value="">Todas las listas</MenuItem>

          {listas.map((lista) => (
            <MenuItem key={lista.codlis} value={lista.codlis}>
              {lista.nomlis}
            </MenuItem>
          ))}
        </Select>
      )}
    </FormControl>
  );
}

export default ListaSelect;

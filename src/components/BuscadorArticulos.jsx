import { useState, useEffect } from 'react';
import {
  TextField,
  Box,
  IconButton,
  InputAdornment,
  Paper,
  Typography,
  CircularProgress
} from '@mui/material';
import { Search, Clear } from '@mui/icons-material';

function BuscadorArticulos({ 
  onBuscar, 
  articulosFiltrados, 
  totalArticulos, 
  loading = false,
  searchTerm 
}) {
  const [terminoBusqueda, setTerminoBusqueda] = useState(searchTerm || '');
  const [debounceTimer, setDebounceTimer] = useState(null);

  // Sincronizar con el prop searchTerm
  useEffect(() => {
    setTerminoBusqueda(searchTerm || '');
  }, [searchTerm]);

  const handleBuscar = (valor) => {
    setTerminoBusqueda(valor);
    
    // Debounce: esperar 500ms después de que el usuario deje de escribir
    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }
    
    const nuevoTimer = setTimeout(() => {
      onBuscar(valor);
    }, 500);
    
    setDebounceTimer(nuevoTimer);
  };

  const limpiarBusqueda = () => {
    setTerminoBusqueda('');
    if (debounceTimer) {
      clearTimeout(debounceTimer);
    }
    onBuscar('');
  };

  // Cleanup del timer
  useEffect(() => {
    return () => {
      if (debounceTimer) {
        clearTimeout(debounceTimer);
      }
    };
  }, [debounceTimer]);

  return (
    <Paper sx={{ p: 2, mb: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
        <TextField
          placeholder="Buscar por nombre de producto..."
          value={terminoBusqueda}
          onChange={(e) => handleBuscar(e.target.value)}
          sx={{ 
            minWidth: 300,
            flex: 1
          }}
          disabled={loading}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                {loading ? <CircularProgress size={20} /> : <Search color="action" />}
              </InputAdornment>
            ),
            endAdornment: terminoBusqueda && (
              <InputAdornment position="end">
                <IconButton 
                  onClick={limpiarBusqueda} 
                  size="small"
                  disabled={loading}
                >
                  <Clear />
                </IconButton>
              </InputAdornment>
            ),
          }}
        />
        
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
          {loading ? (
            <CircularProgress size={20} />
          ) : (
            <>
              <Typography variant="body2" color="text.secondary">
                {articulosFiltrados.toLocaleString()} de {totalArticulos.toLocaleString()} artículos
              </Typography>
              {searchTerm && (
                <Typography variant="body2" color="primary">
                  Filtrado: "{searchTerm}"
                </Typography>
              )}
            </>
          )}
        </Box>
      </Box>
    </Paper>
  );
}

export default BuscadorArticulos;
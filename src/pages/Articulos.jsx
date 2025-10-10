import { useEffect, useState, useCallback } from 'react';
import { getArticulos, getListas } from '../utils/api';

import { DataGrid } from '@mui/x-data-grid';
import {
  Box,
  Typography,
  useTheme,
  useMediaQuery,
  Alert,
  Snackbar,
  CircularProgress,
  Paper,
  Chip,
  TextField,
  InputAdornment,
  IconButton
} from '@mui/material';
import { Search, Clear } from '@mui/icons-material';
import ListaSelect from '../components/ListaSelect';

function Articulos() {
  const [articulos, setArticulos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [totalRows, setTotalRows] = useState(0);
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 10,
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [searchInput, setSearchInput] = useState('');

  const [listaSeleccionada, setListaSeleccionada] = useState(null);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  // Función para cargar artículos
  const fetchArticulos = useCallback(async (page, pageSize, search) => {
    setLoading(true);
    setError(null);
    try {
      console.log('📡 Cargando artículos:', {
        page: page + 1,
        pageSize,
        search
      });

      const data = await getArticulos(page + 1, pageSize, search);

      console.log('✅ Datos recibidos:', {
        articulos: data.articulos?.length,
        total: data.total,
        pagina: data.pagina
      });

      if (data.articulos && Array.isArray(data.articulos)) {
        setArticulos(data.articulos);
        setTotalRows(data.total);
        setSearchTerm(search);
      } else {
        throw new Error('Formato de datos inválido de la API');
      }
    } catch (error) {
      console.error('❌ Error cargando artículos:', error);
      setError(error.message || 'Error al cargar los artículos');
    } finally {
      setLoading(false);
    }
  }, []);

  // Función para manejar el cambio de lista
  const handleListaChange = (lista) => {
    console.log('📋 Lista seleccionada:', lista);
    setListaSeleccionada(lista);
  };
  // Cargar artículos cuando cambia paginationModel o searchTerm
  useEffect(() => {
    fetchArticulos(paginationModel.page, paginationModel.pageSize, searchTerm);
  }, [paginationModel.page, paginationModel.pageSize, searchTerm, fetchArticulos]);

  // Efecto para búsqueda con debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchInput !== searchTerm) {
        setSearchTerm(searchInput);
        setPaginationModel(prev => ({ ...prev, page: 0 })); // Reset a página 0 al buscar
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [searchInput, searchTerm]);

  const handleSearchChange = (event) => {
    setSearchInput(event.target.value);
  };

  const clearSearch = () => {
    setSearchInput('');
    setSearchTerm('');
    setPaginationModel(prev => ({ ...prev, page: 0 }));
  };

  const handlePaginationModelChange = (newModel) => {
    console.log('🔀 Cambiando paginación:', newModel);
    setPaginationModel(newModel);
  };

  // Columnas del DataGrid
  const columns = [
    {
      field: 'codart',
      headerName: 'CÓDIGO',
      width: 100,
      headerAlign: 'center',
      align: 'center',
      renderCell: (params) => (
        <Chip
          label={params.value}
          size="small"
          color="primary"
          variant="outlined"
        />
      ),
    },
    {
      field: 'npm',
      headerName: 'PRODUCTO',
      flex: 1,
      minWidth: 250,
      renderCell: (params) => (
        <Box
          sx={{
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            width: '100%',
          }}
          title={params.value}
        >
          <Typography variant="body2" noWrap>
            {params.value || 'Sin nombre'}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'stock',
      headerName: 'STOCK',
      width: 100,
      type: 'number',
      headerAlign: 'center',
      align: 'center',
      renderCell: (params) => {
        const stock = params.value || 0;
        return (
          <Chip
            label={stock}
            size="small"
            color={stock > 0 ? 'success' : 'error'}
            variant="filled"
          />
        );
      },
    },
    {
      field: 'pcosto',
      headerName: 'PRECIO COSTO',
      width: 130,
      type: 'number',
      headerAlign: 'center',
      align: 'right',
      renderCell: (params) => {
        const value = parseFloat(params.value);
        return (
          <Typography
            variant="body2"
            fontWeight="bold"
            color={value > 0 ? 'success.main' : 'text.secondary'}
          >
            {isNaN(value)
              ? '-'
              : new Intl.NumberFormat('es-AR', {
                style: 'currency',
                currency: 'ARS',
                minimumFractionDigits: 2,
              }).format(value)}
          </Typography>
        );
      },
    },
    {
      field: 'pordif',
      headerName: 'MARGEN %',
      width: 110,
      type: 'number',
      headerAlign: 'center',
      align: 'center',
      renderCell: (params) => {
        const value = parseFloat(params.value);
        const displayValue = isNaN(value) ? 0 : value;
        return (
          <Chip
            label={`${displayValue}%`}
            size="small"
            color={displayValue > 0 ? 'info' : 'default'}
            variant="outlined"
          />
        );
      },
    },
  ];

  // Preparar filas para DataGrid
  const rows = articulos.map((item, index) => ({
    id: item.codart || `art-${paginationModel.page}-${index}`,
    ...item,
  }));

  const handleCloseError = () => {
    setError(null);
  };

  return (
    <Box sx={{
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      bgcolor: 'grey.50',
    }}
    >
      {/* Header Principal */}
      <Paper
        sx={{
          p: 3,
          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
          color: 'white',
          borderRadius: 0,
          boxShadow: 2
        }}
      >
        <Box sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 2
        }}>
          <Box>
            <Typography variant="h4" fontWeight="bold" gutterBottom>
              Drogueria TRAFUL SRL
            </Typography>
            <Typography variant="body1" sx={{ opacity: 0.9 }}>
              Paginación en servidor - {totalRows} artículos totales
            </Typography>
          </Box>

          <Box sx={{ textAlign: 'right' }}>
            <Chip
              label={`Página ${paginationModel.page + 1} de ${Math.ceil(totalRows / paginationModel.pageSize)}`}
              variant="outlined"
              sx={{
                color: 'white',
                borderColor: 'white',
                fontWeight: 'bold'
              }}
            />
          </Box>
        </Box>
      </Paper>

      {/* Barra de Búsqueda */}
      <Box sx={{ p: 2, pb: 1 }}>
        <Paper sx={{ p: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
            <TextField
              placeholder="Buscar por nombre de producto..."
              value={searchInput}
              onChange={handleSearchChange}
              sx={{
                minWidth: 300,
                flex: 1
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search color="action" />
                  </InputAdornment>
                ),
                endAdornment: searchInput && (
                  <InputAdornment position="end">
                    <IconButton onClick={clearSearch} size="small">
                      <Clear />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />

            {/* Nuevo Selector de Listas */}
           <ListaSelect 
            
              onListaChange={handleListaChange}
              listaSeleccionada={listaSeleccionada}
            
           />
            <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
              {loading && <CircularProgress size={20} />}
              <Typography variant="body2" color="text.secondary">
                Mostrando {articulos.length} de {totalRows} artículos
              </Typography>
              {searchTerm && (
                <Chip
                  label={`Filtro: "${searchTerm}"`}
                  size="small"
                  color="primary"
                  onDelete={clearSearch}
                />
              )}
            </Box>
          </Box>
        </Paper>
      </Box>

      {/* Contenedor del DataGrid */}
      <Box sx={{ flex: 1, minHeight: 0, p: 2, pt: 0 }}>
        <Paper
          elevation={1}
          sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden'
          }}
        >
          {/* DataGrid con paginación SERVER - FORMA CORRECTA */}
          <DataGrid
            rows={rows}
            columns={columns}
            loading={loading}
            // Configuración de paginación SERVER - FORMA CORRECTA
            paginationMode="server"
            rowCount={totalRows}
            paginationModel={paginationModel}
            onPaginationModelChange={handlePaginationModelChange}
            pageSizeOptions={[5, 10, 25, 50]}
            // Sorting CLIENTE (para mejor UX)
            sortingMode="client"
            filterMode="client"
            disableRowSelectionOnClick
            density={isMobile ? "compact" : "standard"}
            sx={{
              border: 'none',
              flex: 1,
              '& .MuiDataGrid-columnHeaders': {
                backgroundColor: theme.palette.grey[100],
                borderBottom: `2px solid ${theme.palette.primary.main}`,
                fontSize: isMobile ? '0.75rem' : '0.875rem',
                fontWeight: 'bold',
              },
              '& .MuiDataGrid-cell': {
                borderBottom: `1px solid ${theme.palette.grey[200]}`,
                fontSize: isMobile ? '0.75rem' : '0.875rem',
              },
              '& .MuiDataGrid-row:hover': {
                backgroundColor: theme.palette.action.hover,
              },
              '& .MuiDataGrid-footerContainer': {
                borderTop: `1px solid ${theme.palette.grey[300]}`,
                backgroundColor: theme.palette.grey[50],
              },
              '& .MuiDataGrid-virtualScroller': {
                backgroundColor: 'white',
              },
            }}
          />
        </Paper>
      </Box>

      {/* Snackbar para errores */}
      <Snackbar
        open={!!error}
        autoHideDuration={6000}
        onClose={handleCloseError}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleCloseError} severity="error" sx={{ width: '100%' }}>
          {error}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default Articulos;
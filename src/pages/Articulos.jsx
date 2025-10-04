import { useEffect, useState } from 'react';
import { getArticulos } from '../utils/api';
import { DataGrid } from '@mui/x-data-grid';
import { Box, Typography, useTheme, useMediaQuery } from '@mui/material';

function Articulos() {
    const [articulos, setArticulos] = useState([]);
    const [loading, setLoading] = useState(true);

    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('sm')); // sm = 600px

    useEffect(() => {
        const fetchArticulos = async () => {
            try {
                const data = await getArticulos();
                setArticulos(data);
            } catch (error) {
                console.error('Error cargando artículos:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchArticulos();
    }, []);

    const columns = [
        { field: 'id', headerName: 'ID', width: 60 },
        { field: 'codart', headerName: 'Código', width: 90 },
        {
            field: 'npm',
            headerName: 'Producto',
            flex: 1,
            minWidth: 200,
            renderCell: (params) => (
                <div
                    style={{
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        maxWidth: '100%',
                    }}
                    title={params.value} // para mostrar tooltip con el texto completo
                >
                    {params.value}
                </div>
            ),
        },
        { field: 'stock', headerName: 'Stock', width: 80 },
        {
            field: 'pcosto',
            headerName: 'Precio Costo',
            width: 130,
            renderCell: (params) => {
                const value = parseFloat(params.value);
                return isNaN(value)
                    ? '-'
                    : new Intl.NumberFormat('es-AR', {
                        style: 'currency',
                        currency: 'ARS',
                        minimumFractionDigits: 2,
                    }).format(value);
            }
        }

        ,
        { field: 'pordif', headerName: 'Dif. %', width: 90 },
    ];

    const rows = articulos.map((item, index) => ({
        id: index + 1,
        ...item,
    }));

    return (
        <Box
            sx={{
                height: '100vh',
                width: '100vw',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
            }}
        >
            <Box sx={{ p: 2, pb: 1 }}>
                <Typography variant="h6" noWrap>
                    Lista de Artículos
                </Typography>
            </Box>

            <Box
                sx={{
                    flex: 1,
                    minHeight: 0,
                    px: 2,
                    pb: 2,
                }}
            >
                <DataGrid
                    rows={rows}
                    columns={columns}
                    loading={loading}
                    pageSize={isMobile ? 5 : 10}
                    rowsPerPageOptions={[5, 10, 20]}
                    disableSelectionOnClick
                    sx={{
                        border: '1px solid #ccc',
                        fontSize: isMobile ? '0.75rem' : '0.875rem',
                        '& .MuiDataGrid-cell': {
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                        },
                    }}
                />
            </Box>
        </Box>
    );
}

export default Articulos;

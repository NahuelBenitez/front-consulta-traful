// src/components/Navbar.jsx
import { AppBar, Toolbar, Typography, Box, useMediaQuery, useTheme } from '@mui/material';

function Navbar() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm')); // <600px

  return (
    <AppBar
      position="static"
      elevation={1}
      sx={{
        backgroundColor: '#1877F2', // fondo blanco
        borderBottom: '1px solid #e0e0e0',
      }}
    >
      <Toolbar>
        <Box
          sx={{
            flexGrow: 1,
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <Typography
            variant={isMobile ? 'h6' : 'h5'}
            component="div"
            sx={{
              fontWeight: 'bold',
              color: '#fff', // azul tipo Facebook
              textTransform: 'uppercase',
              letterSpacing: 1,
            }}
          >
            Droguería Traful
          </Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;

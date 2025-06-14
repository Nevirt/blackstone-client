'use client';

import React from 'react';
import {
  Box,
  Container,
  Typography,
  Link,
  IconButton,
  Divider,
} from '@mui/material';
import {
  Facebook,
  Instagram,
  Twitter,
  Email,
  Phone,
  LocationOn,
} from '@mui/icons-material';

const Footer: React.FC = () => {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: 'primary.main',
        color: 'primary.contrastText',
        mt: 'auto',
        pt: { xs: 6, md: 8 },
        pb: { xs: 3, md: 4 },
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background Pattern */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0.03,
          backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,0.5) 35px, rgba(255,255,255,0.5) 70px)',
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Box sx={{ 
          display: 'grid', 
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: '2fr 1fr 1fr 1fr' }, 
          gap: { xs: 3, md: 6 } 
        }}>
          {/* Company Info */}
          <Box>
            <Typography 
              variant="h4" 
              gutterBottom 
              sx={{ 
                fontWeight: 300,
                mb: 3,
                fontSize: { xs: '1.8rem', md: '2.2rem' },
                letterSpacing: '0.05em',
              }}
            >
              BLACK<Box component="span" sx={{ fontWeight: 700 }}>STONE</Box>
            </Typography>
            <Typography 
              variant="body1" 
              sx={{ 
                mb: { xs: 3, md: 4 }, 
                lineHeight: 1.7,
                fontSize: { xs: '0.9rem', md: '1rem' },
                opacity: 0.9,
                maxWidth: '300px',
                display: { xs: 'none', sm: 'block' },
              }}
            >
              Elegancia minimalista en cada detalle. Descubre nuestra colección de moda contemporánea.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <IconButton 
                color="inherit" 
                size="large"
                sx={{
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  '&:hover': { 
                    bgcolor: 'rgba(255, 255, 255, 0.1)',
                    borderColor: 'rgba(255, 255, 255, 0.4)',
                  },
                }}
              >
                <Facebook />
              </IconButton>
              <IconButton 
                color="inherit" 
                size="large"
                sx={{
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  '&:hover': { 
                    bgcolor: 'rgba(255, 255, 255, 0.1)',
                    borderColor: 'rgba(255, 255, 255, 0.4)',
                  },
                }}
              >
                <Instagram />
              </IconButton>
              <IconButton 
                color="inherit" 
                size="large"
                sx={{
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  '&:hover': { 
                    bgcolor: 'rgba(255, 255, 255, 0.1)',
                    borderColor: 'rgba(255, 255, 255, 0.4)',
                  },
                }}
              >
                <Twitter />
              </IconButton>
            </Box>
          </Box>

          {/* Quick Links */}
          <Box sx={{ display: { xs: 'none', md: 'block' } }}>
            <Typography 
              variant="h6" 
              gutterBottom 
              sx={{ 
                fontWeight: 500,
                mb: 3,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                fontSize: '0.9rem',
              }}
            >
              Navegación
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Link 
                href="/productos" 
                color="inherit" 
                underline="none"
                sx={{
                  fontSize: '0.95rem',
                  opacity: 0.9,
                  transition: 'all 0.3s ease',
                  '&:hover': { 
                    opacity: 1,
                    transform: 'translateX(4px)',
                  },
                }}
              >
                Productos
              </Link>
              <Link 
                href="/categorias" 
                color="inherit" 
                underline="none"
                sx={{
                  fontSize: '0.95rem',
                  opacity: 0.9,
                  transition: 'all 0.3s ease',
                  '&:hover': { 
                    opacity: 1,
                    transform: 'translateX(4px)',
                  },
                }}
              >
                Categorías
              </Link>
              <Link 
                href="/ofertas" 
                color="inherit" 
                underline="none"
                sx={{
                  fontSize: '0.95rem',
                  opacity: 0.9,
                  transition: 'all 0.3s ease',
                  '&:hover': { 
                    opacity: 1,
                    transform: 'translateX(4px)',
                  },
                }}
              >
                Ofertas
              </Link>
              <Link 
                href="/nuevos" 
                color="inherit" 
                underline="none"
                sx={{
                  fontSize: '0.95rem',
                  opacity: 0.9,
                  transition: 'all 0.3s ease',
                  '&:hover': { 
                    opacity: 1,
                    transform: 'translateX(4px)',
                  },
                }}
              >
                Novedades
              </Link>
            </Box>
          </Box>

          {/* Customer Service */}
          <Box sx={{ display: { xs: 'none', md: 'block' } }}>
            <Typography 
              variant="h6" 
              gutterBottom 
              sx={{ 
                fontWeight: 500,
                mb: 3,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                fontSize: '0.9rem',
              }}
            >
              Soporte
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Link 
                href="/ayuda" 
                color="inherit" 
                underline="none"
                sx={{
                  fontSize: '0.95rem',
                  opacity: 0.9,
                  transition: 'all 0.3s ease',
                  '&:hover': { 
                    opacity: 1,
                    transform: 'translateX(4px)',
                  },
                }}
              >
                Centro de Ayuda
              </Link>
              <Link 
                href="/envios" 
                color="inherit" 
                underline="none"
                sx={{
                  fontSize: '0.95rem',
                  opacity: 0.9,
                  transition: 'all 0.3s ease',
                  '&:hover': { 
                    opacity: 1,
                    transform: 'translateX(4px)',
                  },
                }}
              >
                Envíos y Devoluciones
              </Link>
              <Link 
                href="/tallas" 
                color="inherit" 
                underline="none"
                sx={{
                  fontSize: '0.95rem',
                  opacity: 0.9,
                  transition: 'all 0.3s ease',
                  '&:hover': { 
                    opacity: 1,
                    transform: 'translateX(4px)',
                  },
                }}
              >
                Guía de Tallas
              </Link>
              <Link 
                href="/contacto" 
                color="inherit" 
                underline="none"
                sx={{
                  fontSize: '0.95rem',
                  opacity: 0.9,
                  transition: 'all 0.3s ease',
                  '&:hover': { 
                    opacity: 1,
                    transform: 'translateX(4px)',
                  },
                }}
              >
                Contacto
              </Link>
            </Box>
          </Box>

          {/* Contact Info */}
          <Box>
            <Typography 
              variant="h6" 
              gutterBottom 
              sx={{ 
                fontWeight: 500,
                mb: 3,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                fontSize: '0.9rem',
              }}
            >
              Contacto
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: { xs: 2, md: 2.5 } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Email 
                  fontSize="small" 
                  sx={{ 
                    opacity: 0.7,
                    fontSize: { xs: '1rem', md: '1.2rem' },
                  }} 
                />
                <Typography 
                  variant="body2"
                  sx={{ 
                    fontSize: { xs: '0.85rem', md: '0.95rem' },
                    opacity: 0.9,
                  }}
                >
                  stonclothes@gmail.com
                </Typography>
              </Box>
              <Box sx={{ display: { xs: 'none', sm: 'flex' }, alignItems: 'center', gap: 2 }}>
                <Phone 
                  fontSize="small" 
                  sx={{ 
                    opacity: 0.7,
                    fontSize: { xs: '1rem', md: '1.2rem' },
                  }} 
                />
                <Typography 
                  variant="body2"
                  sx={{ 
                    fontSize: { xs: '0.85rem', md: '0.95rem' },
                    opacity: 0.9,
                  }}
                >
                  0986-379731
                </Typography>
              </Box>
              <Box sx={{ display: { xs: 'none', sm: 'flex' }, alignItems: 'center', gap: 2 }}>
                <LocationOn 
                  fontSize="small" 
                  sx={{ 
                    opacity: 0.7,
                    fontSize: { xs: '1rem', md: '1.2rem' },
                  }} 
                />
                <Typography 
                  variant="body2"
                  sx={{ 
                    fontSize: { xs: '0.85rem', md: '0.95rem' },
                    opacity: 0.9,
                  }}
                >
                  Calle 123, Colonia, Ciudad
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>

        <Divider sx={{ my: { xs: 4, md: 6 }, bgcolor: 'rgba(255, 255, 255, 0.1)' }} />

        {/* Bottom Section */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 3,
          }}
        >
          <Typography 
            variant="body2" 
            sx={{ 
              opacity: 0.7,
              fontSize: '0.9rem',
              letterSpacing: '0.05em',
            }}
          >
            © {new Date().getFullYear()} BlackStone. Todos los derechos reservados.
          </Typography>
          <Box sx={{ display: 'flex', gap: 4 }}>
            <Link 
              href="/privacidad" 
              color="inherit" 
              underline="none" 
              variant="body2"
              sx={{
                fontSize: '0.9rem',
                opacity: 0.7,
                transition: 'opacity 0.3s ease',
                '&:hover': { opacity: 1 },
              }}
            >
              Privacidad
            </Link>
            <Link 
              href="/terminos" 
              color="inherit" 
              underline="none" 
              variant="body2"
              sx={{
                fontSize: '0.9rem',
                opacity: 0.7,
                transition: 'opacity 0.3s ease',
                '&:hover': { opacity: 1 },
              }}
            >
              Términos
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer; 
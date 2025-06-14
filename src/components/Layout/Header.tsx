'use client';

import React, { useState, useEffect } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Menu,
  MenuItem,
  useMediaQuery,
  useTheme,
  Drawer,
  Divider,
} from '@mui/material';
import {
  Menu as MenuIcon,
  ExpandMore,
  Close,
  Instagram,
  WhatsApp,
  Email,
} from '@mui/icons-material';


const Header: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesAnchor, setCategoriesAnchor] = useState<null | HTMLElement>(null);





  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <AppBar 
      position="fixed" 
      color="transparent" 
      elevation={0} 
      sx={{ 
        backgroundColor: 'transparent',
        backdropFilter: 'blur(8px)',
        zIndex: 1100,
        transition: 'all 0.3s ease',
        border: 'none',
        '&:hover': {
          backgroundColor: 'rgba(0, 0, 0, 0.05)',
        }
      }}
    >
      <Box sx={{ width: '100%', px: { xs: 2, sm: 3, md: 4 } }}>
        <Toolbar sx={{ justifyContent: 'space-between', py: 2, minHeight: '80px', px: '0 !important' }}>
          {/* Logo */}
          <Typography
            variant="h4"
            onClick={() => scrollToSection('hero')}
            sx={{
              fontWeight: 300,
              color: 'white',
              letterSpacing: '0.05em',
              fontSize: { xs: '1.5rem', md: '2rem' },
              cursor: 'pointer',
              transition: 'opacity 0.3s ease',
              '&:hover': { opacity: 0.8 },
            }}
          >
            BLACK<Box component="span" sx={{ fontWeight: 700 }}>STONE</Box>
          </Typography>

          {/* Desktop Navigation */}
          <Box sx={{ 
            display: { xs: 'none', md: 'flex' }, 
            alignItems: 'center', 
            gap: 6 
          }}>
            <Typography
              onClick={() => scrollToSection('acerca')}
              sx={{ 
                color: 'white',
                fontWeight: 400,
                fontSize: '0.95rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                cursor: 'pointer',
                transition: 'color 0.3s ease',
                '&:hover': { color: 'rgba(255,255,255,0.7)' },
              }}
            >
              Acerca
            </Typography>

            <Typography
              onClick={() => scrollToSection('catalogo')}
              sx={{ 
                color: 'white',
                fontWeight: 400,
                fontSize: '0.95rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                cursor: 'pointer',
                transition: 'color 0.3s ease',
                '&:hover': { color: 'rgba(255,255,255,0.7)' },
              }}
            >
              Catálogo
            </Typography>

            <Typography
              onClick={() => scrollToSection('blackclub')}
              sx={{ 
                color: 'white',
                fontWeight: 400,
                fontSize: '0.95rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                cursor: 'pointer',
                transition: 'color 0.3s ease',
                '&:hover': { color: 'rgba(255,255,255,0.7)' },
              }}
            >
              BlackClub
            </Typography>

            <Typography
              onClick={() => scrollToSection('contacto')}
              sx={{ 
                color: 'white',
                fontWeight: 400,
                fontSize: '0.95rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                cursor: 'pointer',
                transition: 'color 0.3s ease',
                '&:hover': { color: 'rgba(255,255,255,0.7)' },
              }}
            >
              Contacto
            </Typography>
            
            {/* Categories */}
            <Box
              sx={{ position: 'relative' }}
              onMouseEnter={(e) => setCategoriesAnchor(e.currentTarget)}
              onMouseLeave={() => setCategoriesAnchor(null)}
            >
              <Typography
                sx={{ 
                  color: 'white',
                  fontWeight: 400,
                  fontSize: '0.95rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  cursor: 'pointer',
                  transition: 'color 0.3s ease',
                  '&:hover': { color: 'rgba(255,255,255,0.7)' },
                  display: 'flex',
                  alignItems: 'center',
                  gap: 0.5,
                }}
              >
                Categorías
                <ExpandMore sx={{ fontSize: '1rem', color: 'white' }} />
              </Typography>
              <Menu
                anchorEl={categoriesAnchor}
                open={Boolean(categoriesAnchor)}
                onClose={() => setCategoriesAnchor(null)}
                MenuListProps={{
                  onMouseLeave: () => setCategoriesAnchor(null),
                }}
                PaperProps={{
                  sx: { 
                    mt: 1, 
                    minWidth: 220,
                    borderRadius: 0,
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                  }
                }}
              >
                <MenuItem
                  sx={{ 
                    py: 1.5,
                    cursor: 'default',
                    '&:hover': { bgcolor: 'transparent' },
                  }}
                >
                  <Box>
                    <Typography sx={{ fontWeight: 500, fontSize: '0.95rem', color: 'text.secondary' }}>
                      Próximamente
                    </Typography>
                  </Box>
                </MenuItem>
              </Menu>
            </Box>
          </Box>

          {/* Actions */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            {/* Filter Toggle (Mobile) */}




            {/* Social Media Icons */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <IconButton
                component="a"
                href="https://www.instagram.com/blackstone"
                target="_blank"
                rel="noopener noreferrer"
                sx={{ 
                  color: 'white',
                  '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.1)' },
                  padding: 1,
                }}
              >
                <Instagram sx={{ fontSize: '1.2rem' }} />
              </IconButton>
              
              <IconButton
                component="a"
                href="https://wa.me/59896379731"
                target="_blank"
                rel="noopener noreferrer"
                sx={{ 
                  color: 'white',
                  '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.1)' },
                  padding: 1,
                }}
              >
                <WhatsApp sx={{ fontSize: '1.2rem' }} />
              </IconButton>
              
              <IconButton
                component="a"
                href="mailto:stonclothes@gmail.com"
                sx={{ 
                  color: 'white',
                  '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.1)' },
                  padding: 1,
                }}
              >
                <Email sx={{ fontSize: '1.2rem' }} />
              </IconButton>
            </Box>

            {/* Mobile Menu */}
            <IconButton
              color="inherit"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              sx={{ 
                display: { xs: 'inline-flex', md: 'none' },
                '&:hover': { bgcolor: 'rgba(255, 255, 255, 0.1)' },
              }}
            >
              <MenuIcon sx={{ color: 'white' }} />
            </IconButton>
          </Box>
        </Toolbar>


      </Box>

      {/* Mobile Menu */}
      <Drawer
        anchor="right"
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        sx={{
          '& .MuiDrawer-paper': {
            width: 320,
            p: 3,
          },
        }}
      >
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Typography variant="h5" sx={{ fontWeight: 300, mb: 2 }}>
            BLACK<Box component="span" sx={{ fontWeight: 700 }}>STONE</Box>
          </Typography>
          

          
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Typography
              sx={{
                color: 'text.primary',
                fontWeight: 400,
                fontSize: '1rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                py: 1.5,
                cursor: 'pointer',
                transition: 'color 0.3s ease',
                '&:hover': { color: 'primary.main' },
              }}
              onClick={() => {
                scrollToSection('acerca');
                setMobileMenuOpen(false);
              }}
            >
              Acerca
            </Typography>
            
            <Typography
              sx={{
                color: 'text.primary',
                fontWeight: 400,
                fontSize: '1rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                py: 1.5,
                cursor: 'pointer',
                transition: 'color 0.3s ease',
                '&:hover': { color: 'primary.main' },
              }}
              onClick={() => {
                scrollToSection('catalogo');
                setMobileMenuOpen(false);
              }}
            >
              Catálogo
            </Typography>

            <Typography
              sx={{
                color: 'text.primary',
                fontWeight: 400,
                fontSize: '1rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                py: 1.5,
                cursor: 'pointer',
                transition: 'color 0.3s ease',
                '&:hover': { color: 'primary.main' },
              }}
              onClick={() => {
                scrollToSection('blackclub');
                setMobileMenuOpen(false);
              }}
            >
              BlackClub
            </Typography>

            <Typography
              sx={{
                color: 'text.primary',
                fontWeight: 400,
                fontSize: '1rem',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                py: 1.5,
                cursor: 'pointer',
                transition: 'color 0.3s ease',
                '&:hover': { color: 'primary.main' },
              }}
              onClick={() => {
                scrollToSection('contacto');
                setMobileMenuOpen(false);
              }}
            >
              Contacto
            </Typography>
          </Box>

          <Divider sx={{ my: 2 }} />
          
          <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 500, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            Categorías
          </Typography>
          
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Box 
              sx={{ 
                py: 1.5,
                pl: 2,
              }}
            >
              <Typography sx={{ fontWeight: 400, fontSize: '0.95rem', color: 'text.secondary' }}>
                Próximamente
              </Typography>
            </Box>
          </Box>

          <Divider sx={{ my: 2 }} />
          
          <Typography variant="h6" color="text.secondary" sx={{ fontWeight: 500, fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em', mb: 2 }}>
            Síguenos
          </Typography>
          
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
            <IconButton
              component="a"
              href="https://www.instagram.com/blackstone"
              target="_blank"
              rel="noopener noreferrer"
              sx={{ 
                color: 'text.primary',
                '&:hover': { color: 'primary.main' },
              }}
            >
              <Instagram />
            </IconButton>
            
            <IconButton
              component="a"
              href="https://wa.me/59896379731"
              target="_blank"
              rel="noopener noreferrer"
              sx={{ 
                color: 'text.primary',
                '&:hover': { color: 'primary.main' },
              }}
            >
              <WhatsApp />
            </IconButton>
            
            <IconButton
              component="a"
              href="mailto:stonclothes@gmail.com"
              sx={{ 
                color: 'text.primary',
                '&:hover': { color: 'primary.main' },
              }}
            >
              <Email />
            </IconButton>
          </Box>
        </Box>
      </Drawer>
    </AppBar>
  );
};

export default Header; 
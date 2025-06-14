'use client';

import React from 'react';
import { Box, Container } from '@mui/material';
import Header from '../Layout/Header';
import Footer from '../Layout/Footer';

interface LayoutProps {
  children: React.ReactNode;
  fullWidth?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ children, fullWidth = false }) => {

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        bgcolor: 'background.default',
      }}
    >
      <Header />
      
      <Box component="main" sx={{ flexGrow: 1, pt: fullWidth ? 0 : 2, pb: fullWidth ? 0 : 4 }}>
        {fullWidth ? (
          <Box sx={{ width: '100%', px: 0 }}>
            {children}
          </Box>
        ) : (
          <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 3 } }}>
            {children}
          </Container>
        )}
      </Box>
      
      <Footer />
    </Box>
  );
};

export default Layout; 
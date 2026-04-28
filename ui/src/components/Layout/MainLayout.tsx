import React from 'react';
import { Box, Container } from '@mui/material';
import { Header } from './Header.js';

export const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Box sx={{ minHeight: '100vh', background: '#080810', color: '#fff' }}>
    <Header />
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {children}
    </Container>
  </Box>
);

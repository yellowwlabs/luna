import './globals.js';
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { LunaProvider } from './contexts/index.js';
import { MainLayout } from './components/index.js';
import { HomePage } from './pages/HomePage.js';
import { AirlinePage } from './pages/AirlinePage.js';
import { HackathonPage } from './pages/HackathonPage.js';
import { LegalPage } from './pages/LegalPage.js';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#6c63ff' },
    background: { default: '#080810', paper: '#0d0d1a' },
  },
  typography: { fontFamily: '"Inter", "Roboto", sans-serif' },
});

const App: React.FC = () => (
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <LunaProvider>
      <BrowserRouter>
        <MainLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/airline" element={<AirlinePage />} />
            <Route path="/hackathon" element={<HackathonPage />} />
            <Route path="/legal" element={<LegalPage />} />
          </Routes>
        </MainLayout>
      </BrowserRouter>
    </LunaProvider>
  </ThemeProvider>
);

export default App;

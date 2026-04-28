import React from 'react';
import { AppBar, Toolbar, Typography, Chip, Box } from '@mui/material';
import ShieldIcon from '@mui/icons-material/Shield';
import { Link as RouterLink } from 'react-router-dom';

export const Header: React.FC = () => (
  <AppBar position="static" sx={{ background: 'linear-gradient(90deg, #0a0a0a 0%, #1a1a2e 100%)', borderBottom: '1px solid #6c63ff33' }}>
    <Toolbar>
      <ShieldIcon sx={{ mr: 1, color: '#6c63ff' }} />
      <Typography
        variant="h6"
        component={RouterLink}
        to="/"
        sx={{ flexGrow: 1, fontWeight: 700, color: '#fff', textDecoration: 'none', letterSpacing: 1 }}
      >
        ZeroReveal
      </Typography>
      <Chip
        label="Midnight Network"
        size="small"
        sx={{ background: '#6c63ff22', color: '#a29bfe', border: '1px solid #6c63ff44', fontSize: 11 }}
      />
      <Box sx={{ display: 'flex', gap: 2, ml: 3 }}>
        {[
          { label: 'Airline', to: '/airline' },
          { label: 'Hackathon', to: '/hackathon' },
          { label: 'Legal Evidence', to: '/legal' },
        ].map(({ label, to }) => (
          <Typography
            key={to}
            component={RouterLink}
            to={to}
            sx={{ color: '#ccc', textDecoration: 'none', fontSize: 14, '&:hover': { color: '#a29bfe' } }}
          >
            {label}
          </Typography>
        ))}
      </Box>
    </Toolbar>
  </AppBar>
);

import React from 'react';
import { Grid, Card, CardContent, CardActionArea, Typography, Box, Chip } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import FlightIcon from '@mui/icons-material/Flight';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import GavelIcon from '@mui/icons-material/Gavel';
import ShieldIcon from '@mui/icons-material/Shield';

const useCases = [
  {
    icon: <FlightIcon sx={{ fontSize: 48, color: '#6c63ff' }} />,
    title: 'Airline Verification',
    subtitle: 'Use Case A',
    description: 'Prove travel eligibility without exposing passport numbers. Airport agent sees only a green checkmark — not your data.',
    path: '/airline',
    tag: 'Zero-Knowledge Proof',
  },
  {
    icon: <EmojiEventsIcon sx={{ fontSize: 48, color: '#00cec9' }} />,
    title: 'Hackathon Blind Judging',
    subtitle: 'Use Case B',
    description: 'Submit projects anonymously. Legal identity revealed only on winning — eliminating geographic and gender bias.',
    path: '/hackathon',
    tag: 'Selective Disclosure',
  },
  {
    icon: <GavelIcon sx={{ fontSize: 48, color: '#fd79a8' }} />,
    title: 'Legal Evidence Collection',
    subtitle: 'Use Case C',
    description: 'Securely store sensitive evidence. Grant per-recipient access with cryptographic keys — identity never exposed.',
    path: '/legal',
    tag: 'Access Control',
  },
];

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  return (
    <Box>
      <Box sx={{ textAlign: 'center', py: 6 }}>
        <ShieldIcon sx={{ fontSize: 64, color: '#6c63ff', mb: 2 }} />
        <Typography variant="h3" sx={{ fontWeight: 800, mb: 1, background: 'linear-gradient(90deg,#6c63ff,#a29bfe)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          ZeroReveal
        </Typography>
        <Typography variant="h6" sx={{ color: '#aaa', mb: 1 }}>Privacy-Preserving Identity Verification on Midnight Network</Typography>
        <Typography variant="body2" sx={{ color: '#666', maxWidth: 600, mx: 'auto' }}>
          Verify the truth of a statement — not the data behind it. Raw PII stays in your encrypted vault; the blockchain sees only cryptographic commitments.
        </Typography>
      </Box>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        {useCases.map((uc) => (
          <Grid size={{ xs: 12, md: 4 }} key={uc.path}>
            <Card sx={{ background: '#0d0d1a', border: '1px solid #6c63ff22', borderRadius: 3, height: '100%', '&:hover': { borderColor: '#6c63ff88' }, transition: 'border-color .2s' }}>
              <CardActionArea onClick={() => navigate(uc.path)} sx={{ height: '100%', p: 1 }}>
                <CardContent>
                  <Box sx={{ mb: 2 }}>{uc.icon}</Box>
                  <Chip label={uc.tag} size="small" sx={{ mb: 1, background: '#6c63ff22', color: '#a29bfe', fontSize: 10 }} />
                  <Typography variant="overline" sx={{ color: '#666', display: 'block' }}>{uc.subtitle}</Typography>
                  <Typography variant="h6" sx={{ color: '#fff', fontWeight: 700, mb: 1 }}>{uc.title}</Typography>
                  <Typography variant="body2" sx={{ color: '#999' }}>{uc.description}</Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 6, p: 3, borderRadius: 2, background: '#0d0d1a', border: '1px solid #6c63ff22' }}>
        <Typography variant="subtitle2" sx={{ color: '#6c63ff', mb: 1, fontWeight: 700 }}>HOW IT WORKS</Typography>
        <Grid container spacing={2}>
          {[
            { step: '1', label: 'Upload & Hash', desc: 'Files are hashed client-side. Raw data never leaves your browser.' },
            { step: '2', label: 'Encrypt & Store', desc: 'Encrypted ciphertext uploaded to IPFS. Only the CID is on-chain.' },
            { step: '3', label: 'ZK Proof', desc: 'Midnight circuits generate a zero-knowledge proof of the commitment.' },
            { step: '4', label: 'Verify', desc: 'Verifiers receive a boolean result — true/false. No raw data ever.' },
          ].map(({ step, label, desc }) => (
            <Grid size={{ xs: 6, md: 3 }} key={step}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h4" sx={{ color: '#6c63ff', fontWeight: 800 }}>{step}</Typography>
                <Typography variant="subtitle2" sx={{ color: '#fff', mb: 0.5 }}>{label}</Typography>
                <Typography variant="caption" sx={{ color: '#777' }}>{desc}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
};

import React from 'react';
import { Box, Typography } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import HourglassEmptyIcon from '@mui/icons-material/HourglassEmpty';

interface Props {
  status: 'verified' | 'rejected' | 'pending' | null;
  label?: string;
}

export const ProofBadge: React.FC<Props> = ({ status, label }) => {
  if (!status) return null;

  const config = {
    verified: { icon: <CheckCircleIcon sx={{ fontSize: 48, color: '#00b894' }} />, color: '#00b89422', border: '#00b89466', text: '#00b894', msg: label ?? 'Identity Verified' },
    rejected: { icon: <CancelIcon sx={{ fontSize: 48, color: '#d63031' }} />, color: '#d6303122', border: '#d6303166', text: '#d63031', msg: label ?? 'Verification Failed' },
    pending: { icon: <HourglassEmptyIcon sx={{ fontSize: 48, color: '#fdcb6e' }} />, color: '#fdcb6e22', border: '#fdcb6e66', text: '#fdcb6e', msg: label ?? 'Generating ZK Proof…' },
  }[status];

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1, p: 3, borderRadius: 2, background: config.color, border: `2px solid ${config.border}` }}>
      {config.icon}
      <Typography variant="h6" sx={{ color: config.text, fontWeight: 700 }}>
        {config.msg}
      </Typography>
      {status === 'verified' && (
        <Typography variant="caption" sx={{ color: '#aaa' }}>
          Zero-knowledge proof verified on Midnight Network
        </Typography>
      )}
    </Box>
  );
};

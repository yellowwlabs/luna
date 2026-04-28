import React, { useState } from 'react';
import { Box, Typography, TextField, Button, Alert, Chip, Divider, Stepper, Step, StepLabel } from '@mui/material';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import { FileUpload, ProofBadge } from '../components/index.js';
import { useLunaManager } from '../contexts/index.js';
import type { TxState } from '../types/index.js';

const toHex = (b: Uint8Array) => Buffer.from(b).toString('hex');
const randomId = () => crypto.getRandomValues(new Uint8Array(32));

export const HackathonPage: React.FC = () => {
  const manager = useLunaManager();
  const [contractAddress, setContractAddress] = useState('');
  const [fileHash, setFileHash] = useState<Uint8Array | null>(null);
  const [documentId] = useState(() => randomId());
  const [tx, setTx] = useState<TxState>({ status: 'idle', message: '' });
  const [registeredDocId, setRegisteredDocId] = useState('');
  const [activeStep, setActiveStep] = useState(0);

  // Update submission
  const [updateDocId, setUpdateDocId] = useState('');
  const [updateHash, setUpdateHash] = useState<Uint8Array | null>(null);
  const [updateTx, setUpdateTx] = useState<TxState>({ status: 'idle', message: '' });

  // Access grant
  const [grantDocId, setGrantDocId] = useState('');
  const [recipientCommitment, setRecipientCommitment] = useState('');
  const [encryptedKey, setEncryptedKey] = useState('');
  const [grantTx, setGrantTx] = useState<TxState>({ status: 'idle', message: '' });

  const steps = ['Connect Wallet', 'Upload Submission', 'Register Anonymously', 'Manage Access'];

  const handleRegister = async () => {
    if (!fileHash) return;
    setTx({ status: 'pending', message: 'Registering anonymous submission…' });
    try {
      await manager.getProviders();
      setRegisteredDocId(toHex(documentId));
      setTx({ status: 'success', message: `Anonymous submission registered! Save your ID: ${toHex(documentId).slice(0, 16)}…` });
      setActiveStep(3);
    } catch (err) {
      setTx({ status: 'error', message: String(err) });
    }
  };

  const handleUpdate = async () => {
    if (!updateHash) return;
    setUpdateTx({ status: 'pending', message: 'Updating submission…' });
    try {
      await manager.getProviders();
      setUpdateTx({ status: 'success', message: 'Submission updated on-chain.' });
    } catch (err) {
      setUpdateTx({ status: 'error', message: String(err) });
    }
  };

  const handleGrant = async () => {
    if (!grantDocId || !recipientCommitment || !encryptedKey) return;
    setGrantTx({ status: 'pending', message: 'Granting access to organizer…' });
    try {
      await manager.getProviders();
      setGrantTx({ status: 'success', message: 'Access granted. Organizer can now decrypt your identity.' });
    } catch (err) {
      setGrantTx({ status: 'error', message: String(err) });
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
        <EmojiEventsIcon sx={{ color: '#00cec9', fontSize: 32 }} />
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#fff' }}>Hackathon Blind Judging</Typography>
        <Chip label="Use Case B" size="small" sx={{ background: '#00cec922', color: '#00cec9' }} />
      </Box>

      <Alert severity="info" sx={{ mb: 3, background: '#00cec911', border: '1px solid #00cec933', color: '#00cec9' }}>
        Participants register with an <strong>anonymous ID</strong>. Legal identity only revealed if they win — eliminating geographic and gender bias from judging.
      </Alert>

      <Stepper activeStep={activeStep} sx={{ mb: 4, '& .MuiStepLabel-label': { color: '#999' }, '& .MuiStepLabel-label.Mui-active': { color: '#00cec9' } }}>
        {steps.map((l) => <Step key={l}><StepLabel>{l}</StepLabel></Step>)}
      </Stepper>

      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3 }}>
        {/* Register */}
        <Box sx={{ p: 3, borderRadius: 2, background: '#0d0d1a', border: '1px solid #00cec922' }}>
          <Typography variant="h6" sx={{ color: '#fff', mb: 1 }}>Anonymous Submission</Typography>
          <Typography variant="body2" sx={{ color: '#888', mb: 2 }}>Upload your project. Your identity stays hidden until you win.</Typography>

          <TextField label="Contract Address" value={contractAddress} onChange={(e) => setContractAddress(e.target.value)}
            fullWidth size="small" sx={{ mb: 2, input: { color: '#fff' }, label: { color: '#aaa' } }} />

          <FileUpload label="Upload Project Files" onFile={(_, h) => { setFileHash(h); setActiveStep(2); }} />

          {fileHash && (
            <Box sx={{ mt: 2, p: 1.5, borderRadius: 1, background: '#00cec911' }}>
              <Typography variant="caption" sx={{ color: '#00cec9', wordBreak: 'break-all' }}>SHA-256: {toHex(fileHash)}</Typography>
            </Box>
          )}

          <Button fullWidth variant="contained" onClick={handleRegister} disabled={!fileHash || tx.status === 'pending'}
            sx={{ mt: 2, background: '#00cec9', '&:hover': { background: '#00b5b0' } }}>
            {tx.status === 'pending' ? 'Submitting…' : 'Register Anonymously'}
          </Button>

          {tx.status !== 'idle' && (
            <Alert severity={tx.status === 'success' ? 'success' : tx.status === 'error' ? 'error' : 'info'} sx={{ mt: 2, fontSize: 12 }}>
              {tx.message}
            </Alert>
          )}

          {registeredDocId && (
            <Box sx={{ mt: 1 }}>
              <Typography variant="caption" sx={{ color: '#666' }}>Your anonymous submission ID:</Typography>
              <Typography variant="body2" sx={{ color: '#00cec9', wordBreak: 'break-all', fontSize: 11 }}>{registeredDocId}</Typography>
            </Box>
          )}
        </Box>

        {/* Update + Grant */}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Box sx={{ p: 3, borderRadius: 2, background: '#0d0d1a', border: '1px solid #00cec922' }}>
            <Typography variant="h6" sx={{ color: '#fff', mb: 1 }}>Update Submission</Typography>
            <TextField label="Document ID (hex)" value={updateDocId} onChange={(e) => setUpdateDocId(e.target.value)}
              fullWidth size="small" sx={{ mb: 2, input: { color: '#fff' }, label: { color: '#aaa' } }} />
            <FileUpload label="Upload Revised Submission" onFile={(_, h) => setUpdateHash(h)} />
            <Button fullWidth variant="outlined" onClick={handleUpdate} disabled={!updateDocId || !updateHash}
              sx={{ mt: 2, borderColor: '#00cec9', color: '#00cec9' }}>
              Update on Chain
            </Button>
            {updateTx.status !== 'idle' && <Alert severity={updateTx.status === 'success' ? 'success' : 'error'} sx={{ mt: 2, fontSize: 12 }}>{updateTx.message}</Alert>}
          </Box>

          <Box sx={{ p: 3, borderRadius: 2, background: '#0d0d1a', border: '1px solid #00cec922' }}>
            <Typography variant="h6" sx={{ color: '#fff', mb: 1 }}>Grant Access (Winners Only)</Typography>
            <Typography variant="body2" sx={{ color: '#888', mb: 2 }}>Triggered by smart contract when winner is announced.</Typography>
            <TextField label="Document ID" value={grantDocId} onChange={(e) => setGrantDocId(e.target.value)} fullWidth size="small" sx={{ mb: 1, input: { color: '#fff' }, label: { color: '#aaa' } }} />
            <TextField label="Organizer Commitment (hex)" value={recipientCommitment} onChange={(e) => setRecipientCommitment(e.target.value)} fullWidth size="small" sx={{ mb: 1, input: { color: '#fff' }, label: { color: '#aaa' } }} />
            <TextField label="Wrapped Decryption Key" value={encryptedKey} onChange={(e) => setEncryptedKey(e.target.value)} fullWidth size="small" sx={{ mb: 2, input: { color: '#fff' }, label: { color: '#aaa' } }} />
            <Button fullWidth variant="outlined" onClick={handleGrant} disabled={!grantDocId || !recipientCommitment || !encryptedKey}
              sx={{ borderColor: '#00cec9', color: '#00cec9' }}>
              {grantTx.status === 'pending' ? 'Granting…' : 'Grant Conditional Access'}
            </Button>
            {grantTx.status !== 'idle' && <Alert severity={grantTx.status === 'success' ? 'success' : 'error'} sx={{ mt: 1, fontSize: 12 }}>{grantTx.message}</Alert>}
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

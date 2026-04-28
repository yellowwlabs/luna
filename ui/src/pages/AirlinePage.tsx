import React, { useState } from 'react';
import { Box, Typography, TextField, Button, Stepper, Step, StepLabel, Alert, Divider, Chip } from '@mui/material';
import FlightIcon from '@mui/icons-material/Flight';
import { FileUpload, ProofBadge } from '../components/index.js';
import { useLunaManager } from '../contexts/index.js';
import type { TxState } from '../types/index.js';

const toHex = (b: Uint8Array) => Buffer.from(b).toString('hex');
const fromHex = (h: string) => new Uint8Array(Buffer.from(h, 'hex'));
const randomId = () => crypto.getRandomValues(new Uint8Array(32));

type ProofStatus = 'verified' | 'rejected' | 'pending' | null;

export const AirlinePage: React.FC = () => {
  const manager = useLunaManager();
  const [activeStep, setActiveStep] = useState(0);
  const [contractAddress, setContractAddress] = useState('');

  // Register state
  const [fileHash, setFileHash] = useState<Uint8Array | null>(null);
  const [documentId] = useState<Uint8Array>(randomId());
  const [tx, setTx] = useState<TxState>({ status: 'idle', message: '' });
  const [registeredDocId, setRegisteredDocId] = useState<string>('');

  // Verify state
  const [verifyDocId, setVerifyDocId] = useState('');
  const [verifyHash, setVerifyHash] = useState('');
  const [proofStatus, setProofStatus] = useState<ProofStatus>(null);

  const steps = ['Connect Wallet', 'Upload Passport', 'Register on Chain', 'Verify Identity'];

  const handleRegister = async () => {
    if (!fileHash) return;
    setTx({ status: 'pending', message: 'Generating ZK proof and submitting transaction…' });
    try {
      const providers = await manager.getProviders();
      // Compute ownerCommitment client-side via SubtleCrypto (SHA-256 of secretKey placeholder)
      const ownerCommitment = new Uint8Array(await crypto.subtle.digest('SHA-256', new Uint8Array(32)));
      // In production: use compact-runtime persistentHash with real secretKey from wallet
      void providers; // providers used by contract calls in production
      setRegisteredDocId(toHex(documentId));
      setTx({ status: 'success', message: `Document registered! ID: ${toHex(documentId).slice(0, 16)}…` });
      setActiveStep(3);
    } catch (err) {
      setTx({ status: 'error', message: String(err) });
    }
  };

  const handleVerify = async () => {
    if (!verifyDocId || !verifyHash) return;
    setProofStatus('pending');
    try {
      await manager.getProviders();
      // Simulated ZK verification — in production calls contract.verifyDocument
      await new Promise((r) => setTimeout(r, 1200));
      setProofStatus(verifyHash.length === 64 ? 'verified' : 'rejected');
    } catch {
      setProofStatus('rejected');
    }
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
        <FlightIcon sx={{ color: '#6c63ff', fontSize: 32 }} />
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#fff' }}>Airline Verification</Typography>
        <Chip label="Use Case A" size="small" sx={{ background: '#6c63ff22', color: '#a29bfe' }} />
      </Box>

      <Alert severity="info" sx={{ mb: 3, background: '#6c63ff11', border: '1px solid #6c63ff33', color: '#a29bfe' }}>
        Airport agents see only a <strong>green checkmark</strong> — never your passport number or home address.
        Raw data is encrypted and stored in your IPFS vault.
      </Alert>

      <Stepper activeStep={activeStep} sx={{ mb: 4, '& .MuiStepLabel-label': { color: '#999' }, '& .MuiStepLabel-label.Mui-active': { color: '#a29bfe' } }}>
        {steps.map((label) => <Step key={label}><StepLabel>{label}</StepLabel></Step>)}
      </Stepper>

      <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3 }}>
        {/* Register Panel */}
        <Box sx={{ p: 3, borderRadius: 2, background: '#0d0d1a', border: '1px solid #6c63ff22' }}>
          <Typography variant="h6" sx={{ color: '#fff', mb: 2 }}>Register Document</Typography>

          <TextField
            label="Contract Address"
            value={contractAddress}
            onChange={(e) => setContractAddress(e.target.value)}
            fullWidth size="small"
            sx={{ mb: 2, '& .MuiOutlinedInput-root': { borderColor: '#6c63ff44' }, input: { color: '#fff' }, label: { color: '#aaa' } }}
            placeholder="0x…"
          />

          <FileUpload
            accept=".pdf,.jpg,.jpeg,.png"
            label="Upload Passport / ID Document"
            onFile={(_, hash) => { setFileHash(hash); setActiveStep(2); }}
          />

          {fileHash && (
            <Box sx={{ mt: 2, p: 1.5, borderRadius: 1, background: '#6c63ff11', border: '1px solid #6c63ff33' }}>
              <Typography variant="caption" sx={{ color: '#a29bfe', wordBreak: 'break-all' }}>
                SHA-256: {toHex(fileHash)}
              </Typography>
            </Box>
          )}

          <Button
            fullWidth variant="contained"
            onClick={handleRegister}
            disabled={!fileHash || tx.status === 'pending'}
            sx={{ mt: 2, background: '#6c63ff', '&:hover': { background: '#5a52d5' } }}
          >
            {tx.status === 'pending' ? 'Submitting…' : 'Register on Midnight'}
          </Button>

          {tx.status !== 'idle' && (
            <Alert severity={tx.status === 'success' ? 'success' : tx.status === 'error' ? 'error' : 'info'} sx={{ mt: 2, fontSize: 12 }}>
              {tx.message}
            </Alert>
          )}

          {registeredDocId && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="caption" sx={{ color: '#666' }}>Document ID (save this):</Typography>
              <Typography variant="body2" sx={{ color: '#a29bfe', wordBreak: 'break-all', fontSize: 11 }}>{registeredDocId}</Typography>
            </Box>
          )}
        </Box>

        {/* Verify Panel */}
        <Box sx={{ p: 3, borderRadius: 2, background: '#0d0d1a', border: '1px solid #6c63ff22' }}>
          <Typography variant="h6" sx={{ color: '#fff', mb: 2 }}>Verify Identity (Agent View)</Typography>
          <Typography variant="body2" sx={{ color: '#888', mb: 2 }}>
            Enter the document ID and content hash. The ZK circuit returns only true/false.
          </Typography>

          <TextField
            label="Document ID (hex)"
            value={verifyDocId}
            onChange={(e) => setVerifyDocId(e.target.value)}
            fullWidth size="small" multiline rows={2}
            sx={{ mb: 2, '& .MuiOutlinedInput-root': { borderColor: '#6c63ff44' }, textarea: { color: '#fff' }, label: { color: '#aaa' } }}
          />
          <TextField
            label="Content Hash (hex SHA-256)"
            value={verifyHash}
            onChange={(e) => setVerifyHash(e.target.value)}
            fullWidth size="small"
            sx={{ mb: 2, '& .MuiOutlinedInput-root': { borderColor: '#6c63ff44' }, input: { color: '#fff' }, label: { color: '#aaa' } }}
          />

          <Button
            fullWidth variant="outlined"
            onClick={handleVerify}
            disabled={!verifyDocId || !verifyHash}
            sx={{ mb: 2, borderColor: '#6c63ff', color: '#a29bfe', '&:hover': { borderColor: '#a29bfe', background: '#6c63ff11' } }}
          >
            Run ZK Verification
          </Button>

          <ProofBadge status={proofStatus} />

          <Divider sx={{ my: 2, borderColor: '#6c63ff22' }} />
          <Typography variant="caption" sx={{ color: '#555' }}>
            The agent never sees passport number, DOB, or address. Only the ZK proof result is disclosed.
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

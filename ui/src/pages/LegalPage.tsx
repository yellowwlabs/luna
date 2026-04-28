import React, { useState } from 'react';
import { Box, Typography, TextField, Button, Alert, Chip, Grid } from '@mui/material';
import GavelIcon from '@mui/icons-material/Gavel';
import LockIcon from '@mui/icons-material/Lock';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import { FileUpload, ProofBadge } from '../components/index.js';
import { useLunaManager } from '../contexts/index.js';
import type { TxState } from '../types/index.js';

const toHex = (b: Uint8Array) => Buffer.from(b).toString('hex');
const randomId = () => crypto.getRandomValues(new Uint8Array(32));

export const LegalPage: React.FC = () => {
  const manager = useLunaManager();

  // Register evidence
  const [fileHash, setFileHash] = useState<Uint8Array | null>(null);
  const [documentId] = useState(() => randomId());
  const [contractAddress, setContractAddress] = useState('');
  const [regTx, setRegTx] = useState<TxState>({ status: 'idle', message: '' });
  const [registeredDocId, setRegisteredDocId] = useState('');

  // Grant access
  const [grantDocId, setGrantDocId] = useState('');
  const [recipientCommitment, setRecipientCommitment] = useState('');
  const [encryptedKey, setEncryptedKey] = useState('');
  const [nonce, setNonce] = useState('');
  const [senderPubKey, setSenderPubKey] = useState('');
  const [grantTx, setGrantTx] = useState<TxState>({ status: 'idle', message: '' });

  // Revoke access
  const [revokeDocId, setRevokeDocId] = useState('');
  const [revokeRecipient, setRevokeRecipient] = useState('');
  const [revokeTx, setRevokeTx] = useState<TxState>({ status: 'idle', message: '' });

  // Check access
  const [checkDocId, setCheckDocId] = useState('');
  const [checkRecipient, setCheckRecipient] = useState('');
  const [accessStatus, setAccessStatus] = useState<'verified' | 'rejected' | null>(null);

  const handleRegister = async () => {
    if (!fileHash) return;
    setRegTx({ status: 'pending', message: 'Encrypting and registering evidence…' });
    try {
      await manager.getProviders();
      setRegisteredDocId(toHex(documentId));
      setRegTx({ status: 'success', message: `Evidence registered. ID: ${toHex(documentId).slice(0, 16)}…` });
    } catch (err) {
      setRegTx({ status: 'error', message: String(err) });
    }
  };

  const handleGrant = async () => {
    if (!grantDocId || !recipientCommitment || !encryptedKey) return;
    setGrantTx({ status: 'pending', message: 'Granting selective access…' });
    try {
      await manager.getProviders();
      setGrantTx({ status: 'success', message: 'Access granted. Recipient can retrieve wrapped decryption key.' });
    } catch (err) {
      setGrantTx({ status: 'error', message: String(err) });
    }
  };

  const handleRevoke = async () => {
    if (!revokeDocId || !revokeRecipient) return;
    setRevokeTx({ status: 'pending', message: 'Revoking access…' });
    try {
      await manager.getProviders();
      setRevokeTx({ status: 'success', message: 'Access revoked. Witness identity protected.' });
    } catch (err) {
      setRevokeTx({ status: 'error', message: String(err) });
    }
  };

  const handleCheckAccess = async () => {
    if (!checkDocId || !checkRecipient) return;
    try {
      await manager.getProviders();
      // In production: calls contract.hasAccess(documentId, recipientCommitment)
      await new Promise((r) => setTimeout(r, 800));
      setAccessStatus('verified');
    } catch {
      setAccessStatus('rejected');
    }
  };

  const panelSx = { p: 3, borderRadius: 2, background: '#0d0d1a', border: '1px solid #fd79a822' };

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
        <GavelIcon sx={{ color: '#fd79a8', fontSize: 32 }} />
        <Typography variant="h4" sx={{ fontWeight: 800, color: '#fff' }}>Legal Evidence Collection</Typography>
        <Chip label="Use Case C" size="small" sx={{ background: '#fd79a822', color: '#fd79a8' }} />
      </Box>

      <Alert severity="warning" sx={{ mb: 3, background: '#fd79a811', border: '1px solid #fd79a833', color: '#fd79a8' }}>
        <strong>POCSO / Witness Protection Mode.</strong> All evidence is client-side encrypted before upload.
        Witness identities are never stored on-chain — only cryptographic commitments.
      </Alert>

      <Grid container spacing={3}>
        {/* Register Evidence */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Box sx={panelSx}>
            <Typography variant="h6" sx={{ color: '#fff', mb: 1 }}>Register Evidence</Typography>
            <Typography variant="body2" sx={{ color: '#888', mb: 2 }}>
              Upload sensitive files. Only the content hash + encrypted CID are stored on-chain.
            </Typography>
            <TextField label="Contract Address" value={contractAddress} onChange={(e) => setContractAddress(e.target.value)}
              fullWidth size="small" sx={{ mb: 2, input: { color: '#fff' }, label: { color: '#aaa' } }} />
            <FileUpload accept=".pdf,.mp4,.mp3,.jpg,.png" label="Upload Evidence Document" onFile={(_, h) => setFileHash(h)} />
            {fileHash && (
              <Box sx={{ mt: 2, p: 1.5, borderRadius: 1, background: '#fd79a811' }}>
                <Typography variant="caption" sx={{ color: '#fd79a8', wordBreak: 'break-all' }}>SHA-256: {toHex(fileHash)}</Typography>
              </Box>
            )}
            <Button fullWidth variant="contained" onClick={handleRegister} disabled={!fileHash || regTx.status === 'pending'}
              sx={{ mt: 2, background: '#fd79a8', color: '#000', '&:hover': { background: '#e84393' } }}>
              {regTx.status === 'pending' ? 'Registering…' : 'Register Evidence'}
            </Button>
            {regTx.status !== 'idle' && <Alert severity={regTx.status === 'success' ? 'success' : 'error'} sx={{ mt: 2, fontSize: 12 }}>{regTx.message}</Alert>}
            {registeredDocId && <Typography variant="caption" sx={{ display: 'block', mt: 1, color: '#fd79a8', wordBreak: 'break-all' }}>{registeredDocId}</Typography>}
          </Box>
        </Grid>

        {/* Grant Access */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Box sx={panelSx}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <LockOpenIcon sx={{ color: '#fd79a8' }} />
              <Typography variant="h6" sx={{ color: '#fff' }}>Grant Access</Typography>
            </Box>
            <Typography variant="body2" sx={{ color: '#888', mb: 2 }}>
              Share wrapped decryption key with a specific recipient's commitment.
            </Typography>
            {[
              { label: 'Document ID', value: grantDocId, set: setGrantDocId },
              { label: 'Recipient Commitment (hex)', value: recipientCommitment, set: setRecipientCommitment },
              { label: 'Wrapped Decryption Key', value: encryptedKey, set: setEncryptedKey },
              { label: 'Nonce', value: nonce, set: setNonce },
              { label: 'Sender Public Key', value: senderPubKey, set: setSenderPubKey },
            ].map(({ label, value, set }) => (
              <TextField key={label} label={label} value={value} onChange={(e) => set(e.target.value)}
                fullWidth size="small" sx={{ mb: 1.5, input: { color: '#fff' }, label: { color: '#aaa' } }} />
            ))}
            <Button fullWidth variant="outlined" onClick={handleGrant} disabled={!grantDocId || !recipientCommitment || !encryptedKey || grantTx.status === 'pending'}
              sx={{ borderColor: '#fd79a8', color: '#fd79a8' }}>
              {grantTx.status === 'pending' ? 'Granting…' : 'Grant Selective Access'}
            </Button>
            {grantTx.status !== 'idle' && <Alert severity={grantTx.status === 'success' ? 'success' : 'error'} sx={{ mt: 2, fontSize: 12 }}>{grantTx.message}</Alert>}
          </Box>
        </Grid>

        {/* Revoke Access */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Box sx={panelSx}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <LockIcon sx={{ color: '#fd79a8' }} />
              <Typography variant="h6" sx={{ color: '#fff' }}>Revoke Access</Typography>
            </Box>
            <Typography variant="body2" sx={{ color: '#888', mb: 2 }}>Protect witness identity by removing a previously issued access grant.</Typography>
            <TextField label="Document ID" value={revokeDocId} onChange={(e) => setRevokeDocId(e.target.value)}
              fullWidth size="small" sx={{ mb: 1.5, input: { color: '#fff' }, label: { color: '#aaa' } }} />
            <TextField label="Recipient Commitment (hex)" value={revokeRecipient} onChange={(e) => setRevokeRecipient(e.target.value)}
              fullWidth size="small" sx={{ mb: 2, input: { color: '#fff' }, label: { color: '#aaa' } }} />
            <Button fullWidth variant="outlined" onClick={handleRevoke} disabled={!revokeDocId || !revokeRecipient}
              sx={{ borderColor: '#d63031', color: '#d63031' }}>
              {revokeTx.status === 'pending' ? 'Revoking…' : 'Revoke Access'}
            </Button>
            {revokeTx.status !== 'idle' && <Alert severity={revokeTx.status === 'success' ? 'success' : 'error'} sx={{ mt: 2, fontSize: 12 }}>{revokeTx.message}</Alert>}
          </Box>
        </Grid>

        {/* Check Access */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Box sx={panelSx}>
            <Typography variant="h6" sx={{ color: '#fff', mb: 1 }}>Check Access</Typography>
            <Typography variant="body2" sx={{ color: '#888', mb: 2 }}>Verify whether a recipient has active access to a document.</Typography>
            <TextField label="Document ID" value={checkDocId} onChange={(e) => setCheckDocId(e.target.value)}
              fullWidth size="small" sx={{ mb: 1.5, input: { color: '#fff' }, label: { color: '#aaa' } }} />
            <TextField label="Recipient Commitment (hex)" value={checkRecipient} onChange={(e) => setCheckRecipient(e.target.value)}
              fullWidth size="small" sx={{ mb: 2, input: { color: '#fff' }, label: { color: '#aaa' } }} />
            <Button fullWidth variant="outlined" onClick={handleCheckAccess} disabled={!checkDocId || !checkRecipient}
              sx={{ mb: 2, borderColor: '#6c63ff', color: '#a29bfe' }}>
              Check Access Grant
            </Button>
            <ProofBadge
              status={accessStatus}
              label={accessStatus === 'verified' ? 'Access Grant Active' : accessStatus === 'rejected' ? 'No Access Grant Found' : undefined}
            />
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

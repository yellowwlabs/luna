import React, { useRef, useState } from 'react';
import { Box, Typography, Button } from '@mui/material';
import UploadFileIcon from '@mui/icons-material/UploadFile';

interface Props {
  onFile: (file: File, hash: Uint8Array) => void;
  accept?: string;
  label?: string;
}

const hashFile = async (file: File): Promise<Uint8Array> => {
  const buf = await file.arrayBuffer();
  const digest = await crypto.subtle.digest('SHA-256', buf);
  return new Uint8Array(digest);
};

export const FileUpload: React.FC<Props> = ({ onFile, accept = '*', label = 'Upload Document' }) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [hashing, setHashing] = useState(false);

  const handleFile = async (file: File) => {
    setHashing(true);
    setFileName(file.name);
    const hash = await hashFile(file);
    onFile(file, hash);
    setHashing(false);
  };

  return (
    <Box
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) void handleFile(f); }}
      sx={{
        border: '2px dashed #6c63ff66', borderRadius: 2, p: 3, textAlign: 'center', cursor: 'pointer',
        background: '#0d0d1a', '&:hover': { borderColor: '#6c63ff', background: '#6c63ff11' }, transition: 'all .2s',
      }}
    >
      <input ref={inputRef} type="file" accept={accept} style={{ display: 'none' }} onChange={(e) => { const f = e.target.files?.[0]; if (f) void handleFile(f); }} />
      <UploadFileIcon sx={{ fontSize: 40, color: '#6c63ff', mb: 1 }} />
      <Typography variant="body1" sx={{ color: '#ccc' }}>{hashing ? 'Hashing…' : fileName ?? label}</Typography>
      <Typography variant="caption" sx={{ color: '#666' }}>
        {fileName ? 'File hashed client-side. Raw data never leaves your browser.' : 'Drag & drop or click to browse'}
      </Typography>
      {!fileName && (
        <Button size="small" variant="outlined" sx={{ mt: 1, borderColor: '#6c63ff55', color: '#a29bfe' }}>
          Browse
        </Button>
      )}
    </Box>
  );
};

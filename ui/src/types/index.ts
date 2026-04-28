export type UseCase = 'airline' | 'hackathon' | 'legal-evidence';

export interface DocumentMeta {
  documentId: string;       // hex
  contentHash: string;      // hex
  storageCid: string;
  fileType: string;
  useCase: UseCase;
  isActive: boolean;
}

export interface AccessGrantMeta {
  documentId: string;
  recipientCommitment: string;
  encryptedKey: string;
  nonce: string;
  senderPublicKey: string;
}

export type TxStatus = 'idle' | 'pending' | 'success' | 'error';

export interface TxState {
  status: TxStatus;
  message: string;
}

import { randomBytes as nodeRandomBytes } from 'crypto';
import * as compactRuntime from '@midnight-ntwrk/compact-runtime';

export const randomBytes = (n: number): Uint8Array => new Uint8Array(nodeRandomBytes(n));

const _bytesDescriptor = new compactRuntime.CompactTypeBytes(32);

/**
 * Computes persistentHash<Bytes<32>>(secretKey) — matches what the luna contract
 * stores as ownerCommitment and checks during owner-auth circuits.
 */
export const computeOwnerCommitment = (secretKey: Uint8Array): Uint8Array =>
  compactRuntime.persistentHash(_bytesDescriptor, secretKey);

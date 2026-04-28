import type { WitnessContext } from '@midnight-ntwrk/compact-runtime';
import type { Ledger } from './managed/luna-contracts/contract/index.js';

export type LunaPrivateState = {
  readonly secretKey: Uint8Array;
};

export const createLunaPrivateState = (secretKey: Uint8Array): LunaPrivateState => ({
  secretKey,
});

export const witnesses = {
  secretKey: ({
    privateState,
  }: WitnessContext<Ledger, LunaPrivateState>): [LunaPrivateState, Uint8Array] => [
    privateState,
    privateState.secretKey,
  ],
};

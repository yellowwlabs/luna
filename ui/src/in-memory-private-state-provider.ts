import type { ContractAddress, SigningKey } from '@midnight-ntwrk/compact-runtime';
import type {
  ExportPrivateStatesOptions,
  ExportSigningKeysOptions,
  ImportPrivateStatesOptions,
  ImportPrivateStatesResult,
  ImportSigningKeysOptions,
  ImportSigningKeysResult,
  PrivateStateExport,
  PrivateStateId,
  PrivateStateProvider,
  SigningKeyExport,
} from '@midnight-ntwrk/midnight-js-types';

export const inMemoryPrivateStateProvider = <PSI extends PrivateStateId, PS = unknown>(): PrivateStateProvider<PSI, PS> => {
  const privateStates = new Map<ContractAddress, Map<PSI, PS>>();
  const signingKeys = new Map<ContractAddress, SigningKey>();
  let contractAddress: ContractAddress | null = null;

  const requireAddress = (): ContractAddress => {
    if (!contractAddress) throw new Error('Contract address not set');
    return contractAddress;
  };

  const getScopedStates = (addr: ContractAddress): Map<PSI, PS> => {
    if (!privateStates.has(addr)) privateStates.set(addr, new Map());
    return privateStates.get(addr)!;
  };

  const enc = <T>(v: T) => JSON.stringify(v);
  const dec = <T>(v: string) => JSON.parse(v) as T;

  return {
    setContractAddress(addr) { contractAddress = addr; },
    set(key, state) { getScopedStates(requireAddress()).set(key, state); return Promise.resolve(); },
    get(key) { return Promise.resolve(getScopedStates(requireAddress()).get(key) ?? null); },
    remove(key) { getScopedStates(requireAddress()).delete(key); return Promise.resolve(); },
    clear() { privateStates.delete(requireAddress()); return Promise.resolve(); },
    setSigningKey(addr, key) { signingKeys.set(addr, key); return Promise.resolve(); },
    getSigningKey(addr) { return Promise.resolve(signingKeys.get(addr) ?? null); },
    removeSigningKey(addr) { signingKeys.delete(addr); return Promise.resolve(); },
    clearSigningKeys() { signingKeys.clear(); return Promise.resolve(); },
    exportPrivateStates(_opts?: ExportPrivateStatesOptions): Promise<PrivateStateExport> {
      const addr = requireAddress();
      return Promise.resolve({
        format: 'midnight-private-state-export',
        encryptedPayload: enc({ contractAddress: addr, states: Object.fromEntries(Array.from(getScopedStates(addr).entries()).map(([k, v]) => [k, enc(v)])) }),
        salt: 'in-memory',
      });
    },
    importPrivateStates(data: PrivateStateExport, opts?: ImportPrivateStatesOptions): Promise<ImportPrivateStatesResult> {
      const addr = requireAddress();
      const strategy = opts?.conflictStrategy ?? 'error';
      const payload = dec<{ states?: Record<string, string> }>(data.encryptedPayload);
      const scoped = getScopedStates(addr);
      let imported = 0, skipped = 0, overwritten = 0;
      for (const [rawId, serialized] of Object.entries(payload.states ?? {})) {
        const id = rawId as PSI;
        if (scoped.has(id)) {
          if (strategy === 'skip') { skipped++; continue; }
          if (strategy === 'error') return Promise.reject(new Error(`Conflict for '${id}'`));
          overwritten++;
        } else { imported++; }
        scoped.set(id, dec<PS>(serialized));
      }
      return Promise.resolve({ imported, skipped, overwritten });
    },
    exportSigningKeys(_opts?: ExportSigningKeysOptions): Promise<SigningKeyExport> {
      return Promise.resolve({ format: 'midnight-signing-key-export', encryptedPayload: enc({ keys: Object.fromEntries(signingKeys.entries()) }), salt: 'in-memory' });
    },
    importSigningKeys(data: SigningKeyExport, opts?: ImportSigningKeysOptions): Promise<ImportSigningKeysResult> {
      const strategy = opts?.conflictStrategy ?? 'error';
      const payload = dec<{ keys?: Record<ContractAddress, SigningKey> }>(data.encryptedPayload);
      let imported = 0, skipped = 0, overwritten = 0;
      for (const [addr, key] of Object.entries(payload.keys ?? {})) {
        if (signingKeys.has(addr)) {
          if (strategy === 'skip') { skipped++; continue; }
          if (strategy === 'error') return Promise.reject(new Error(`Conflict for '${addr}'`));
          overwritten++;
        } else { imported++; }
        signingKeys.set(addr, key);
      }
      return Promise.resolve({ imported, skipped, overwritten });
    },
  };
};

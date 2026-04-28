import fs from 'fs';
import { envVars } from '../config/envVars';

export interface NetworkConfig {
  indexer: string;
  indexerWS: string;
  node: string;
  proofServer: string;
  name: string;
}

export interface StorageConfig {
  provider: 'ipfs' | 'arweave';
  pinataJwt?: string;
  pinataGateway: string;
}

/**
 * Strip the legacy /ipfs suffix from a Pinata gateway URL.
 * The Pinata v3 Files API expects just the domain.
 */
function normalisePinataGateway(url: string): string {
  return url.replace(/\/ipfs\/?$/, '').replace(/\/$/, '');
}

export class EnvironmentManager {
  static getNetworkConfig(): NetworkConfig {
    const network = envVars.MIDNIGHT_NETWORK;

    const networks: Record<string, NetworkConfig> = {
      preprod: {
        indexer: envVars.MIDNIGHT_INDEXER_URL,
        indexerWS: envVars.MIDNIGHT_INDEXER_WS_URL,
        node: envVars.MIDNIGHT_NODE_URL,
        proofServer: envVars.PROOF_SERVER_URL,
        name: 'Preprod',
      },
      undeployed: {
        indexer: envVars.MIDNIGHT_INDEXER_URL ?? 'http://127.0.0.1:8088/api/v3/graphql',
        indexerWS: envVars.MIDNIGHT_INDEXER_WS_URL ?? 'ws://127.0.0.1:8088/api/v3/graphql/ws',
        node: envVars.MIDNIGHT_NODE_URL ?? 'http://127.0.0.1:9944',
        proofServer: envVars.PROOF_SERVER_URL ?? 'http://127.0.0.1:6300',
        name: 'Undeployed (Local)',
      },
    };

    return networks[network] ?? networks['undeployed'];
  }

  static getStorageConfig(): StorageConfig {
    const provider = (process.env.STORAGE_PROVIDER ?? 'ipfs') as 'ipfs' | 'arweave';
    return {
      provider,
      pinataJwt: process.env.PINATA_JWT,
      pinataGateway: normalisePinataGateway(
        process.env.PINATA_GATEWAY ?? 'https://gateway.pinata.cloud'
      ),
    };
  }

  static validateStorageConfig(): void {
    const config = this.getStorageConfig();
    if (config.provider === 'ipfs' && !config.pinataJwt) {
      throw new Error('PINATA_JWT is required when using IPFS storage provider');
    }
  }
}
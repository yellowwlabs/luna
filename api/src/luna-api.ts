import path from 'path';
import { type Logger } from 'pino';
import { type Observable } from 'rxjs';
import {
  type ContractAddress,
  type MidnightProviders,
} from '@midnight-ntwrk/midnight-js-types';
import {
  deployContract,
  findDeployedContract,
} from '@midnight-ntwrk/midnight-js-contracts';
import { Contract, type Ledger } from '../../contracts/src/managed/luna-contracts/contract/index.js';
import { witnesses, type LunaPrivateState, createLunaPrivateState } from '../../contracts/src/witnesses.js';
import { randomBytes } from 'crypto';

export type { Ledger };

export type LunaProviders = MidnightProviders<LunaPrivateState, string>;

const CONTRACT_NAME = 'luna-contracts';
const zkConfigPath = path.join(process.cwd(), 'src', 'contracts', 'managed', CONTRACT_NAME);

const makeSecretKey = (): Uint8Array => new Uint8Array(randomBytes(32));

export interface DocumentInput {
  documentId: Uint8Array;
  contentHash: Uint8Array;
  storageCid: string;
  ownerCommitment: Uint8Array;
  fileType: string;
  useCase: 'airline' | 'hackathon' | 'legal-evidence';
}

export interface AccessGrantInput {
  documentId: Uint8Array;
  recipientCommitment: Uint8Array;
  encryptedKey: string;
  nonce: string;
  senderPublicKey: string;
}

export class DeployedLunaAPI {
  constructor(
    private readonly deployedContract: Awaited<ReturnType<typeof deployContract<LunaPrivateState, string, Ledger>>>,
    readonly deployedContractAddress: ContractAddress,
    private readonly logger: Logger,
  ) {}

  get state$(): Observable<Ledger> {
    return this.deployedContract.currentState$ as Observable<Ledger>;
  }

  async registerDocument(input: DocumentInput): Promise<void> {
    this.logger.info({ documentId: Buffer.from(input.documentId).toString('hex') }, 'Registering document');
    await this.deployedContract.callTx.registerDocument(
      input.documentId,
      input.contentHash,
      input.storageCid,
      input.ownerCommitment,
      input.fileType,
      input.useCase,
    );
  }

  async verifyDocument(documentId: Uint8Array, providedHash: Uint8Array): Promise<boolean> {
    const result = await this.deployedContract.callTx.verifyDocument(documentId, providedHash);
    return result as unknown as boolean;
  }

  async updateDocument(documentId: Uint8Array, newContentHash: Uint8Array, newStorageCid: string): Promise<void> {
    await this.deployedContract.callTx.updateDocument(documentId, newContentHash, newStorageCid);
  }

  async deactivateDocument(documentId: Uint8Array): Promise<void> {
    await this.deployedContract.callTx.deactivateDocument(documentId);
  }

  async grantAccess(input: AccessGrantInput): Promise<void> {
    await this.deployedContract.callTx.grantAccess(
      input.documentId,
      input.recipientCommitment,
      input.encryptedKey,
      input.nonce,
      input.senderPublicKey,
    );
  }

  async revokeAccess(documentId: Uint8Array, recipientCommitment: Uint8Array): Promise<void> {
    await this.deployedContract.callTx.revokeAccess(documentId, recipientCommitment);
  }

  async hasAccess(documentId: Uint8Array, recipientCommitment: Uint8Array): Promise<boolean> {
    const result = await this.deployedContract.callTx.hasAccess(documentId, recipientCommitment);
    return result as unknown as boolean;
  }
}

export class LunaAPI {
  static async deploy(providers: LunaProviders, logger: Logger): Promise<DeployedLunaAPI> {
    logger.info('Deploying Luna contract');
    const secretKey = makeSecretKey();
    const privateState = createLunaPrivateState(secretKey);
    const contract = new Contract<LunaPrivateState>(witnesses);

    const deployed = await deployContract(providers, {
      contract,
      privateStateKey: 'luna',
      initialPrivateState: privateState,
    });

    const address = deployed.deployTxData.public.contractAddress;
    logger.info({ address }, 'Luna contract deployed');
    return new DeployedLunaAPI(deployed, address, logger);
  }

  static async join(
    providers: LunaProviders,
    contractAddress: ContractAddress,
    logger: Logger,
  ): Promise<DeployedLunaAPI> {
    logger.info({ contractAddress }, 'Joining existing Luna contract');
    const secretKey = makeSecretKey();
    const privateState = createLunaPrivateState(secretKey);
    const contract = new Contract<LunaPrivateState>(witnesses);

    const joined = await findDeployedContract(providers, {
      contract,
      contractAddress,
      privateStateKey: 'luna',
      initialPrivateState: privateState,
    });

    logger.info({ contractAddress }, 'Joined Luna contract');
    return new DeployedLunaAPI(joined, contractAddress, logger);
  }
}

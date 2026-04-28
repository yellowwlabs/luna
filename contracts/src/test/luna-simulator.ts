import {
  type CircuitContext,
  QueryContext,
  sampleContractAddress,
  createConstructorContext,
  CostModel,
} from '@midnight-ntwrk/compact-runtime';
import {
  Contract,
  type Ledger,
  ledger,
} from '../managed/luna-contracts/contract/index.js';
import { type LunaPrivateState, witnesses } from '../witnesses.js';
import { computeOwnerCommitment } from './utils.js';

export class LunaSimulator {
  readonly contract: Contract<LunaPrivateState>;
  circuitContext: CircuitContext<LunaPrivateState>;

  constructor(secretKey: Uint8Array) {
    this.contract = new Contract<LunaPrivateState>(witnesses);
    const { currentPrivateState, currentContractState, currentZswapLocalState } =
      this.contract.initialState(createConstructorContext({ secretKey }, '0'.repeat(64)));
    this.circuitContext = {
      currentPrivateState,
      currentZswapLocalState,
      costModel: CostModel.initialCostModel(),
      currentQueryContext: new QueryContext(
        currentContractState.data,
        sampleContractAddress(),
      ),
    };
  }

  switchUser(secretKey: Uint8Array): void {
    this.circuitContext.currentPrivateState = { secretKey };
  }

  getLedger(): Ledger {
    return ledger(this.circuitContext.currentQueryContext.state);
  }

  getPrivateState(): LunaPrivateState {
    return this.circuitContext.currentPrivateState;
  }

  /** Returns persistentHash(secretKey) — the value used as ownerCommitment in registerDocument. */
  ownerCommitment(): Uint8Array {
    return computeOwnerCommitment(this.getPrivateState().secretKey);
  }

  registerDocument(
    documentId: Uint8Array,
    contentHash: Uint8Array,
    storageCid: string,
    ownerCommitment: Uint8Array,
    fileType: string,
    useCase: string,
  ): Ledger {
    this.circuitContext = this.contract.impureCircuits.registerDocument(
      this.circuitContext,
      documentId,
      contentHash,
      storageCid,
      ownerCommitment,
      fileType,
      useCase,
    ).context;
    return this.getLedger();
  }

  verifyDocument(documentId: Uint8Array, providedHash: Uint8Array): boolean {
    return this.contract.impureCircuits.verifyDocument(
      this.circuitContext,
      documentId,
      providedHash,
    ).result;
  }

  updateDocument(
    documentId: Uint8Array,
    newContentHash: Uint8Array,
    newStorageCid: string,
  ): Ledger {
    this.circuitContext = this.contract.impureCircuits.updateDocument(
      this.circuitContext,
      documentId,
      newContentHash,
      newStorageCid,
    ).context;
    return this.getLedger();
  }

  deactivateDocument(documentId: Uint8Array): Ledger {
    this.circuitContext = this.contract.impureCircuits.deactivateDocument(
      this.circuitContext,
      documentId,
    ).context;
    return this.getLedger();
  }

  grantAccess(
    documentId: Uint8Array,
    recipientCommitment: Uint8Array,
    encryptedKey: string,
    nonce: string,
    senderPublicKey: string,
  ): Ledger {
    this.circuitContext = this.contract.impureCircuits.grantAccess(
      this.circuitContext,
      documentId,
      recipientCommitment,
      encryptedKey,
      nonce,
      senderPublicKey,
    ).context;
    return this.getLedger();
  }

  revokeAccess(documentId: Uint8Array, recipientCommitment: Uint8Array): Ledger {
    this.circuitContext = this.contract.impureCircuits.revokeAccess(
      this.circuitContext,
      documentId,
      recipientCommitment,
    ).context;
    return this.getLedger();
  }

  hasAccess(documentId: Uint8Array, recipientCommitment: Uint8Array): boolean {
    return this.contract.impureCircuits.hasAccess(
      this.circuitContext,
      documentId,
      recipientCommitment,
    ).result;
  }

  getAccessGrant(
    documentId: Uint8Array,
    recipientCommitment: Uint8Array,
  ): { encryptedKey: string; nonce: string; senderPublicKey: string } {
    return this.contract.impureCircuits.getAccessGrant(
      this.circuitContext,
      documentId,
      recipientCommitment,
    ).result;
  }

  getDocument(documentId: Uint8Array): {
    contentHash: Uint8Array;
    storageCid: string;
    ownerCommitment: Uint8Array;
    fileType: string;
    isActive: boolean;
  } {
    return this.contract.impureCircuits.getDocument(this.circuitContext, documentId).result;
  }
}

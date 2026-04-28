import type * as __compactRuntime from '@midnight-ntwrk/compact-runtime';

export type Witnesses<PS> = {
  secretKey(context: __compactRuntime.WitnessContext<Ledger, PS>): [PS, Uint8Array];
}

export type ImpureCircuits<PS> = {
  registerDocument(context: __compactRuntime.CircuitContext<PS>,
                   documentId_0: Uint8Array,
                   contentHash_0: Uint8Array,
                   storageCid_0: string,
                   ownerCommitment_0: Uint8Array,
                   fileType_0: string,
                   useCase_0: string): __compactRuntime.CircuitResults<PS, []>;
  verifyDocument(context: __compactRuntime.CircuitContext<PS>,
                 documentId_0: Uint8Array,
                 providedHash_0: Uint8Array): __compactRuntime.CircuitResults<PS, boolean>;
  updateDocument(context: __compactRuntime.CircuitContext<PS>,
                 documentId_0: Uint8Array,
                 newContentHash_0: Uint8Array,
                 newStorageCid_0: string): __compactRuntime.CircuitResults<PS, []>;
  deactivateDocument(context: __compactRuntime.CircuitContext<PS>,
                     documentId_0: Uint8Array): __compactRuntime.CircuitResults<PS, []>;
  getDocument(context: __compactRuntime.CircuitContext<PS>,
              documentId_0: Uint8Array): __compactRuntime.CircuitResults<PS, { contentHash: Uint8Array,
                                                                               storageCid: string,
                                                                               ownerCommitment: Uint8Array,
                                                                               fileType: string,
                                                                               useCase: string,
                                                                               isActive: boolean
                                                                             }>;
  grantAccess(context: __compactRuntime.CircuitContext<PS>,
              documentId_0: Uint8Array,
              recipientCommitment_0: Uint8Array,
              encryptedKey_0: string,
              nonce_0: string,
              senderPublicKey_0: string): __compactRuntime.CircuitResults<PS, []>;
  revokeAccess(context: __compactRuntime.CircuitContext<PS>,
               documentId_0: Uint8Array,
               recipientCommitment_0: Uint8Array): __compactRuntime.CircuitResults<PS, []>;
  hasAccess(context: __compactRuntime.CircuitContext<PS>,
            documentId_0: Uint8Array,
            recipientCommitment_0: Uint8Array): __compactRuntime.CircuitResults<PS, boolean>;
  getAccessGrant(context: __compactRuntime.CircuitContext<PS>,
                 documentId_0: Uint8Array,
                 recipientCommitment_0: Uint8Array): __compactRuntime.CircuitResults<PS, { encryptedKey: string,
                                                                                           nonce: string,
                                                                                           senderPublicKey: string
                                                                                         }>;
}

export type PureCircuits = {
  computeGrantKey(documentId_0: Uint8Array, recipientCommitment_0: Uint8Array): Uint8Array;
}

export type Circuits<PS> = {
  computeGrantKey(context: __compactRuntime.CircuitContext<PS>,
                  documentId_0: Uint8Array,
                  recipientCommitment_0: Uint8Array): __compactRuntime.CircuitResults<PS, Uint8Array>;
  registerDocument(context: __compactRuntime.CircuitContext<PS>,
                   documentId_0: Uint8Array,
                   contentHash_0: Uint8Array,
                   storageCid_0: string,
                   ownerCommitment_0: Uint8Array,
                   fileType_0: string,
                   useCase_0: string): __compactRuntime.CircuitResults<PS, []>;
  verifyDocument(context: __compactRuntime.CircuitContext<PS>,
                 documentId_0: Uint8Array,
                 providedHash_0: Uint8Array): __compactRuntime.CircuitResults<PS, boolean>;
  updateDocument(context: __compactRuntime.CircuitContext<PS>,
                 documentId_0: Uint8Array,
                 newContentHash_0: Uint8Array,
                 newStorageCid_0: string): __compactRuntime.CircuitResults<PS, []>;
  deactivateDocument(context: __compactRuntime.CircuitContext<PS>,
                     documentId_0: Uint8Array): __compactRuntime.CircuitResults<PS, []>;
  getDocument(context: __compactRuntime.CircuitContext<PS>,
              documentId_0: Uint8Array): __compactRuntime.CircuitResults<PS, { contentHash: Uint8Array,
                                                                               storageCid: string,
                                                                               ownerCommitment: Uint8Array,
                                                                               fileType: string,
                                                                               useCase: string,
                                                                               isActive: boolean
                                                                             }>;
  grantAccess(context: __compactRuntime.CircuitContext<PS>,
              documentId_0: Uint8Array,
              recipientCommitment_0: Uint8Array,
              encryptedKey_0: string,
              nonce_0: string,
              senderPublicKey_0: string): __compactRuntime.CircuitResults<PS, []>;
  revokeAccess(context: __compactRuntime.CircuitContext<PS>,
               documentId_0: Uint8Array,
               recipientCommitment_0: Uint8Array): __compactRuntime.CircuitResults<PS, []>;
  hasAccess(context: __compactRuntime.CircuitContext<PS>,
            documentId_0: Uint8Array,
            recipientCommitment_0: Uint8Array): __compactRuntime.CircuitResults<PS, boolean>;
  getAccessGrant(context: __compactRuntime.CircuitContext<PS>,
                 documentId_0: Uint8Array,
                 recipientCommitment_0: Uint8Array): __compactRuntime.CircuitResults<PS, { encryptedKey: string,
                                                                                           nonce: string,
                                                                                           senderPublicKey: string
                                                                                         }>;
}

export type Ledger = {
  documents: {
    isEmpty(): boolean;
    size(): bigint;
    member(key_0: Uint8Array): boolean;
    lookup(key_0: Uint8Array): { contentHash: Uint8Array,
                                 storageCid: string,
                                 ownerCommitment: Uint8Array,
                                 fileType: string,
                                 useCase: string,
                                 isActive: boolean
                               };
    [Symbol.iterator](): Iterator<[Uint8Array, { contentHash: Uint8Array,
  storageCid: string,
  ownerCommitment: Uint8Array,
  fileType: string,
  useCase: string,
  isActive: boolean
}]>
  };
  accessGrants: {
    isEmpty(): boolean;
    size(): bigint;
    member(key_0: Uint8Array): boolean;
    lookup(key_0: Uint8Array): { encryptedKey: string,
                                 nonce: string,
                                 senderPublicKey: string
                               };
    [Symbol.iterator](): Iterator<[Uint8Array, { encryptedKey: string, nonce: string, senderPublicKey: string }]>
  };
  readonly documentCount: bigint;
}

export type ContractReferenceLocations = any;

export declare const contractReferenceLocations : ContractReferenceLocations;

export declare class Contract<PS = any, W extends Witnesses<PS> = Witnesses<PS>> {
  witnesses: W;
  circuits: Circuits<PS>;
  impureCircuits: ImpureCircuits<PS>;
  constructor(witnesses: W);
  initialState(context: __compactRuntime.ConstructorContext<PS>): __compactRuntime.ConstructorResult<PS>;
}

export declare function ledger(state: __compactRuntime.StateValue | __compactRuntime.ChargedState): Ledger;
export declare const pureCircuits: PureCircuits;

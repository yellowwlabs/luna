import * as __compactRuntime from '@midnight-ntwrk/compact-runtime';
__compactRuntime.checkRuntimeVersion('0.14.0');

const _descriptor_0 = new __compactRuntime.CompactTypeBytes(32);

const _descriptor_1 = __compactRuntime.CompactTypeOpaqueString;

class _AccessGrant_0 {
  alignment() {
    return _descriptor_1.alignment().concat(_descriptor_1.alignment().concat(_descriptor_1.alignment()));
  }
  fromValue(value_0) {
    return {
      encryptedKey: _descriptor_1.fromValue(value_0),
      nonce: _descriptor_1.fromValue(value_0),
      senderPublicKey: _descriptor_1.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_1.toValue(value_0.encryptedKey).concat(_descriptor_1.toValue(value_0.nonce).concat(_descriptor_1.toValue(value_0.senderPublicKey)));
  }
}

const _descriptor_2 = new _AccessGrant_0();

const _descriptor_3 = __compactRuntime.CompactTypeBoolean;

class _DocumentRecord_0 {
  alignment() {
    return _descriptor_0.alignment().concat(_descriptor_1.alignment().concat(_descriptor_0.alignment().concat(_descriptor_1.alignment().concat(_descriptor_1.alignment().concat(_descriptor_3.alignment())))));
  }
  fromValue(value_0) {
    return {
      contentHash: _descriptor_0.fromValue(value_0),
      storageCid: _descriptor_1.fromValue(value_0),
      ownerCommitment: _descriptor_0.fromValue(value_0),
      fileType: _descriptor_1.fromValue(value_0),
      useCase: _descriptor_1.fromValue(value_0),
      isActive: _descriptor_3.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_0.toValue(value_0.contentHash).concat(_descriptor_1.toValue(value_0.storageCid).concat(_descriptor_0.toValue(value_0.ownerCommitment).concat(_descriptor_1.toValue(value_0.fileType).concat(_descriptor_1.toValue(value_0.useCase).concat(_descriptor_3.toValue(value_0.isActive))))));
  }
}

const _descriptor_4 = new _DocumentRecord_0();

const _descriptor_5 = new __compactRuntime.CompactTypeUnsignedInteger(65535n, 2);

const _descriptor_6 = new __compactRuntime.CompactTypeVector(2, _descriptor_0);

const _descriptor_7 = new __compactRuntime.CompactTypeUnsignedInteger(18446744073709551615n, 8);

class _Either_0 {
  alignment() {
    return _descriptor_3.alignment().concat(_descriptor_0.alignment().concat(_descriptor_0.alignment()));
  }
  fromValue(value_0) {
    return {
      is_left: _descriptor_3.fromValue(value_0),
      left: _descriptor_0.fromValue(value_0),
      right: _descriptor_0.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_3.toValue(value_0.is_left).concat(_descriptor_0.toValue(value_0.left).concat(_descriptor_0.toValue(value_0.right)));
  }
}

const _descriptor_8 = new _Either_0();

const _descriptor_9 = new __compactRuntime.CompactTypeUnsignedInteger(340282366920938463463374607431768211455n, 16);

class _ContractAddress_0 {
  alignment() {
    return _descriptor_0.alignment();
  }
  fromValue(value_0) {
    return {
      bytes: _descriptor_0.fromValue(value_0)
    }
  }
  toValue(value_0) {
    return _descriptor_0.toValue(value_0.bytes);
  }
}

const _descriptor_10 = new _ContractAddress_0();

const _descriptor_11 = new __compactRuntime.CompactTypeUnsignedInteger(255n, 1);

export class Contract {
  witnesses;
  constructor(...args_0) {
    if (args_0.length !== 1) {
      throw new __compactRuntime.CompactError(`Contract constructor: expected 1 argument, received ${args_0.length}`);
    }
    const witnesses_0 = args_0[0];
    if (typeof(witnesses_0) !== 'object') {
      throw new __compactRuntime.CompactError('first (witnesses) argument to Contract constructor is not an object');
    }
    if (typeof(witnesses_0.secretKey) !== 'function') {
      throw new __compactRuntime.CompactError('first (witnesses) argument to Contract constructor does not contain a function-valued field named secretKey');
    }
    this.witnesses = witnesses_0;
    this.circuits = {
      computeGrantKey(context, ...args_1) {
        return { result: pureCircuits.computeGrantKey(...args_1), context };
      },
      registerDocument: (...args_1) => {
        if (args_1.length !== 7) {
          throw new __compactRuntime.CompactError(`registerDocument: expected 7 arguments (as invoked from Typescript), received ${args_1.length}`);
        }
        const contextOrig_0 = args_1[0];
        const documentId_0 = args_1[1];
        const contentHash_0 = args_1[2];
        const storageCid_0 = args_1[3];
        const ownerCommitment_0 = args_1[4];
        const fileType_0 = args_1[5];
        const useCase_0 = args_1[6];
        if (!(typeof(contextOrig_0) === 'object' && contextOrig_0.currentQueryContext != undefined)) {
          __compactRuntime.typeError('registerDocument',
                                     'argument 1 (as invoked from Typescript)',
                                     'luna.compact line 66 char 1',
                                     'CircuitContext',
                                     contextOrig_0)
        }
        if (!(documentId_0.buffer instanceof ArrayBuffer && documentId_0.BYTES_PER_ELEMENT === 1 && documentId_0.length === 32)) {
          __compactRuntime.typeError('registerDocument',
                                     'argument 1 (argument 2 as invoked from Typescript)',
                                     'luna.compact line 66 char 1',
                                     'Bytes<32>',
                                     documentId_0)
        }
        if (!(contentHash_0.buffer instanceof ArrayBuffer && contentHash_0.BYTES_PER_ELEMENT === 1 && contentHash_0.length === 32)) {
          __compactRuntime.typeError('registerDocument',
                                     'argument 2 (argument 3 as invoked from Typescript)',
                                     'luna.compact line 66 char 1',
                                     'Bytes<32>',
                                     contentHash_0)
        }
        if (!(ownerCommitment_0.buffer instanceof ArrayBuffer && ownerCommitment_0.BYTES_PER_ELEMENT === 1 && ownerCommitment_0.length === 32)) {
          __compactRuntime.typeError('registerDocument',
                                     'argument 4 (argument 5 as invoked from Typescript)',
                                     'luna.compact line 66 char 1',
                                     'Bytes<32>',
                                     ownerCommitment_0)
        }
        const context = { ...contextOrig_0, gasCost: __compactRuntime.emptyRunningCost() };
        const partialProofData = {
          input: {
            value: _descriptor_0.toValue(documentId_0).concat(_descriptor_0.toValue(contentHash_0).concat(_descriptor_1.toValue(storageCid_0).concat(_descriptor_0.toValue(ownerCommitment_0).concat(_descriptor_1.toValue(fileType_0).concat(_descriptor_1.toValue(useCase_0)))))),
            alignment: _descriptor_0.alignment().concat(_descriptor_0.alignment().concat(_descriptor_1.alignment().concat(_descriptor_0.alignment().concat(_descriptor_1.alignment().concat(_descriptor_1.alignment())))))
          },
          output: undefined,
          publicTranscript: [],
          privateTranscriptOutputs: []
        };
        const result_0 = this._registerDocument_0(context,
                                                  partialProofData,
                                                  documentId_0,
                                                  contentHash_0,
                                                  storageCid_0,
                                                  ownerCommitment_0,
                                                  fileType_0,
                                                  useCase_0);
        partialProofData.output = { value: [], alignment: [] };
        return { result: result_0, context: context, proofData: partialProofData, gasCost: context.gasCost };
      },
      verifyDocument: (...args_1) => {
        if (args_1.length !== 3) {
          throw new __compactRuntime.CompactError(`verifyDocument: expected 3 arguments (as invoked from Typescript), received ${args_1.length}`);
        }
        const contextOrig_0 = args_1[0];
        const documentId_0 = args_1[1];
        const providedHash_0 = args_1[2];
        if (!(typeof(contextOrig_0) === 'object' && contextOrig_0.currentQueryContext != undefined)) {
          __compactRuntime.typeError('verifyDocument',
                                     'argument 1 (as invoked from Typescript)',
                                     'luna.compact line 87 char 1',
                                     'CircuitContext',
                                     contextOrig_0)
        }
        if (!(documentId_0.buffer instanceof ArrayBuffer && documentId_0.BYTES_PER_ELEMENT === 1 && documentId_0.length === 32)) {
          __compactRuntime.typeError('verifyDocument',
                                     'argument 1 (argument 2 as invoked from Typescript)',
                                     'luna.compact line 87 char 1',
                                     'Bytes<32>',
                                     documentId_0)
        }
        if (!(providedHash_0.buffer instanceof ArrayBuffer && providedHash_0.BYTES_PER_ELEMENT === 1 && providedHash_0.length === 32)) {
          __compactRuntime.typeError('verifyDocument',
                                     'argument 2 (argument 3 as invoked from Typescript)',
                                     'luna.compact line 87 char 1',
                                     'Bytes<32>',
                                     providedHash_0)
        }
        const context = { ...contextOrig_0, gasCost: __compactRuntime.emptyRunningCost() };
        const partialProofData = {
          input: {
            value: _descriptor_0.toValue(documentId_0).concat(_descriptor_0.toValue(providedHash_0)),
            alignment: _descriptor_0.alignment().concat(_descriptor_0.alignment())
          },
          output: undefined,
          publicTranscript: [],
          privateTranscriptOutputs: []
        };
        const result_0 = this._verifyDocument_0(context,
                                                partialProofData,
                                                documentId_0,
                                                providedHash_0);
        partialProofData.output = { value: _descriptor_3.toValue(result_0), alignment: _descriptor_3.alignment() };
        return { result: result_0, context: context, proofData: partialProofData, gasCost: context.gasCost };
      },
      updateDocument: (...args_1) => {
        if (args_1.length !== 4) {
          throw new __compactRuntime.CompactError(`updateDocument: expected 4 arguments (as invoked from Typescript), received ${args_1.length}`);
        }
        const contextOrig_0 = args_1[0];
        const documentId_0 = args_1[1];
        const newContentHash_0 = args_1[2];
        const newStorageCid_0 = args_1[3];
        if (!(typeof(contextOrig_0) === 'object' && contextOrig_0.currentQueryContext != undefined)) {
          __compactRuntime.typeError('updateDocument',
                                     'argument 1 (as invoked from Typescript)',
                                     'luna.compact line 96 char 1',
                                     'CircuitContext',
                                     contextOrig_0)
        }
        if (!(documentId_0.buffer instanceof ArrayBuffer && documentId_0.BYTES_PER_ELEMENT === 1 && documentId_0.length === 32)) {
          __compactRuntime.typeError('updateDocument',
                                     'argument 1 (argument 2 as invoked from Typescript)',
                                     'luna.compact line 96 char 1',
                                     'Bytes<32>',
                                     documentId_0)
        }
        if (!(newContentHash_0.buffer instanceof ArrayBuffer && newContentHash_0.BYTES_PER_ELEMENT === 1 && newContentHash_0.length === 32)) {
          __compactRuntime.typeError('updateDocument',
                                     'argument 2 (argument 3 as invoked from Typescript)',
                                     'luna.compact line 96 char 1',
                                     'Bytes<32>',
                                     newContentHash_0)
        }
        const context = { ...contextOrig_0, gasCost: __compactRuntime.emptyRunningCost() };
        const partialProofData = {
          input: {
            value: _descriptor_0.toValue(documentId_0).concat(_descriptor_0.toValue(newContentHash_0).concat(_descriptor_1.toValue(newStorageCid_0))),
            alignment: _descriptor_0.alignment().concat(_descriptor_0.alignment().concat(_descriptor_1.alignment()))
          },
          output: undefined,
          publicTranscript: [],
          privateTranscriptOutputs: []
        };
        const result_0 = this._updateDocument_0(context,
                                                partialProofData,
                                                documentId_0,
                                                newContentHash_0,
                                                newStorageCid_0);
        partialProofData.output = { value: [], alignment: [] };
        return { result: result_0, context: context, proofData: partialProofData, gasCost: context.gasCost };
      },
      deactivateDocument: (...args_1) => {
        if (args_1.length !== 2) {
          throw new __compactRuntime.CompactError(`deactivateDocument: expected 2 arguments (as invoked from Typescript), received ${args_1.length}`);
        }
        const contextOrig_0 = args_1[0];
        const documentId_0 = args_1[1];
        if (!(typeof(contextOrig_0) === 'object' && contextOrig_0.currentQueryContext != undefined)) {
          __compactRuntime.typeError('deactivateDocument',
                                     'argument 1 (as invoked from Typescript)',
                                     'luna.compact line 115 char 1',
                                     'CircuitContext',
                                     contextOrig_0)
        }
        if (!(documentId_0.buffer instanceof ArrayBuffer && documentId_0.BYTES_PER_ELEMENT === 1 && documentId_0.length === 32)) {
          __compactRuntime.typeError('deactivateDocument',
                                     'argument 1 (argument 2 as invoked from Typescript)',
                                     'luna.compact line 115 char 1',
                                     'Bytes<32>',
                                     documentId_0)
        }
        const context = { ...contextOrig_0, gasCost: __compactRuntime.emptyRunningCost() };
        const partialProofData = {
          input: {
            value: _descriptor_0.toValue(documentId_0),
            alignment: _descriptor_0.alignment()
          },
          output: undefined,
          publicTranscript: [],
          privateTranscriptOutputs: []
        };
        const result_0 = this._deactivateDocument_0(context,
                                                    partialProofData,
                                                    documentId_0);
        partialProofData.output = { value: [], alignment: [] };
        return { result: result_0, context: context, proofData: partialProofData, gasCost: context.gasCost };
      },
      getDocument: (...args_1) => {
        if (args_1.length !== 2) {
          throw new __compactRuntime.CompactError(`getDocument: expected 2 arguments (as invoked from Typescript), received ${args_1.length}`);
        }
        const contextOrig_0 = args_1[0];
        const documentId_0 = args_1[1];
        if (!(typeof(contextOrig_0) === 'object' && contextOrig_0.currentQueryContext != undefined)) {
          __compactRuntime.typeError('getDocument',
                                     'argument 1 (as invoked from Typescript)',
                                     'luna.compact line 129 char 1',
                                     'CircuitContext',
                                     contextOrig_0)
        }
        if (!(documentId_0.buffer instanceof ArrayBuffer && documentId_0.BYTES_PER_ELEMENT === 1 && documentId_0.length === 32)) {
          __compactRuntime.typeError('getDocument',
                                     'argument 1 (argument 2 as invoked from Typescript)',
                                     'luna.compact line 129 char 1',
                                     'Bytes<32>',
                                     documentId_0)
        }
        const context = { ...contextOrig_0, gasCost: __compactRuntime.emptyRunningCost() };
        const partialProofData = {
          input: {
            value: _descriptor_0.toValue(documentId_0),
            alignment: _descriptor_0.alignment()
          },
          output: undefined,
          publicTranscript: [],
          privateTranscriptOutputs: []
        };
        const result_0 = this._getDocument_0(context,
                                             partialProofData,
                                             documentId_0);
        partialProofData.output = { value: _descriptor_4.toValue(result_0), alignment: _descriptor_4.alignment() };
        return { result: result_0, context: context, proofData: partialProofData, gasCost: context.gasCost };
      },
      grantAccess: (...args_1) => {
        if (args_1.length !== 6) {
          throw new __compactRuntime.CompactError(`grantAccess: expected 6 arguments (as invoked from Typescript), received ${args_1.length}`);
        }
        const contextOrig_0 = args_1[0];
        const documentId_0 = args_1[1];
        const recipientCommitment_0 = args_1[2];
        const encryptedKey_0 = args_1[3];
        const nonce_0 = args_1[4];
        const senderPublicKey_0 = args_1[5];
        if (!(typeof(contextOrig_0) === 'object' && contextOrig_0.currentQueryContext != undefined)) {
          __compactRuntime.typeError('grantAccess',
                                     'argument 1 (as invoked from Typescript)',
                                     'luna.compact line 138 char 1',
                                     'CircuitContext',
                                     contextOrig_0)
        }
        if (!(documentId_0.buffer instanceof ArrayBuffer && documentId_0.BYTES_PER_ELEMENT === 1 && documentId_0.length === 32)) {
          __compactRuntime.typeError('grantAccess',
                                     'argument 1 (argument 2 as invoked from Typescript)',
                                     'luna.compact line 138 char 1',
                                     'Bytes<32>',
                                     documentId_0)
        }
        if (!(recipientCommitment_0.buffer instanceof ArrayBuffer && recipientCommitment_0.BYTES_PER_ELEMENT === 1 && recipientCommitment_0.length === 32)) {
          __compactRuntime.typeError('grantAccess',
                                     'argument 2 (argument 3 as invoked from Typescript)',
                                     'luna.compact line 138 char 1',
                                     'Bytes<32>',
                                     recipientCommitment_0)
        }
        const context = { ...contextOrig_0, gasCost: __compactRuntime.emptyRunningCost() };
        const partialProofData = {
          input: {
            value: _descriptor_0.toValue(documentId_0).concat(_descriptor_0.toValue(recipientCommitment_0).concat(_descriptor_1.toValue(encryptedKey_0).concat(_descriptor_1.toValue(nonce_0).concat(_descriptor_1.toValue(senderPublicKey_0))))),
            alignment: _descriptor_0.alignment().concat(_descriptor_0.alignment().concat(_descriptor_1.alignment().concat(_descriptor_1.alignment().concat(_descriptor_1.alignment()))))
          },
          output: undefined,
          publicTranscript: [],
          privateTranscriptOutputs: []
        };
        const result_0 = this._grantAccess_0(context,
                                             partialProofData,
                                             documentId_0,
                                             recipientCommitment_0,
                                             encryptedKey_0,
                                             nonce_0,
                                             senderPublicKey_0);
        partialProofData.output = { value: [], alignment: [] };
        return { result: result_0, context: context, proofData: partialProofData, gasCost: context.gasCost };
      },
      revokeAccess: (...args_1) => {
        if (args_1.length !== 3) {
          throw new __compactRuntime.CompactError(`revokeAccess: expected 3 arguments (as invoked from Typescript), received ${args_1.length}`);
        }
        const contextOrig_0 = args_1[0];
        const documentId_0 = args_1[1];
        const recipientCommitment_0 = args_1[2];
        if (!(typeof(contextOrig_0) === 'object' && contextOrig_0.currentQueryContext != undefined)) {
          __compactRuntime.typeError('revokeAccess',
                                     'argument 1 (as invoked from Typescript)',
                                     'luna.compact line 157 char 1',
                                     'CircuitContext',
                                     contextOrig_0)
        }
        if (!(documentId_0.buffer instanceof ArrayBuffer && documentId_0.BYTES_PER_ELEMENT === 1 && documentId_0.length === 32)) {
          __compactRuntime.typeError('revokeAccess',
                                     'argument 1 (argument 2 as invoked from Typescript)',
                                     'luna.compact line 157 char 1',
                                     'Bytes<32>',
                                     documentId_0)
        }
        if (!(recipientCommitment_0.buffer instanceof ArrayBuffer && recipientCommitment_0.BYTES_PER_ELEMENT === 1 && recipientCommitment_0.length === 32)) {
          __compactRuntime.typeError('revokeAccess',
                                     'argument 2 (argument 3 as invoked from Typescript)',
                                     'luna.compact line 157 char 1',
                                     'Bytes<32>',
                                     recipientCommitment_0)
        }
        const context = { ...contextOrig_0, gasCost: __compactRuntime.emptyRunningCost() };
        const partialProofData = {
          input: {
            value: _descriptor_0.toValue(documentId_0).concat(_descriptor_0.toValue(recipientCommitment_0)),
            alignment: _descriptor_0.alignment().concat(_descriptor_0.alignment())
          },
          output: undefined,
          publicTranscript: [],
          privateTranscriptOutputs: []
        };
        const result_0 = this._revokeAccess_0(context,
                                              partialProofData,
                                              documentId_0,
                                              recipientCommitment_0);
        partialProofData.output = { value: [], alignment: [] };
        return { result: result_0, context: context, proofData: partialProofData, gasCost: context.gasCost };
      },
      hasAccess: (...args_1) => {
        if (args_1.length !== 3) {
          throw new __compactRuntime.CompactError(`hasAccess: expected 3 arguments (as invoked from Typescript), received ${args_1.length}`);
        }
        const contextOrig_0 = args_1[0];
        const documentId_0 = args_1[1];
        const recipientCommitment_0 = args_1[2];
        if (!(typeof(contextOrig_0) === 'object' && contextOrig_0.currentQueryContext != undefined)) {
          __compactRuntime.typeError('hasAccess',
                                     'argument 1 (as invoked from Typescript)',
                                     'luna.compact line 168 char 1',
                                     'CircuitContext',
                                     contextOrig_0)
        }
        if (!(documentId_0.buffer instanceof ArrayBuffer && documentId_0.BYTES_PER_ELEMENT === 1 && documentId_0.length === 32)) {
          __compactRuntime.typeError('hasAccess',
                                     'argument 1 (argument 2 as invoked from Typescript)',
                                     'luna.compact line 168 char 1',
                                     'Bytes<32>',
                                     documentId_0)
        }
        if (!(recipientCommitment_0.buffer instanceof ArrayBuffer && recipientCommitment_0.BYTES_PER_ELEMENT === 1 && recipientCommitment_0.length === 32)) {
          __compactRuntime.typeError('hasAccess',
                                     'argument 2 (argument 3 as invoked from Typescript)',
                                     'luna.compact line 168 char 1',
                                     'Bytes<32>',
                                     recipientCommitment_0)
        }
        const context = { ...contextOrig_0, gasCost: __compactRuntime.emptyRunningCost() };
        const partialProofData = {
          input: {
            value: _descriptor_0.toValue(documentId_0).concat(_descriptor_0.toValue(recipientCommitment_0)),
            alignment: _descriptor_0.alignment().concat(_descriptor_0.alignment())
          },
          output: undefined,
          publicTranscript: [],
          privateTranscriptOutputs: []
        };
        const result_0 = this._hasAccess_0(context,
                                           partialProofData,
                                           documentId_0,
                                           recipientCommitment_0);
        partialProofData.output = { value: _descriptor_3.toValue(result_0), alignment: _descriptor_3.alignment() };
        return { result: result_0, context: context, proofData: partialProofData, gasCost: context.gasCost };
      },
      getAccessGrant: (...args_1) => {
        if (args_1.length !== 3) {
          throw new __compactRuntime.CompactError(`getAccessGrant: expected 3 arguments (as invoked from Typescript), received ${args_1.length}`);
        }
        const contextOrig_0 = args_1[0];
        const documentId_0 = args_1[1];
        const recipientCommitment_0 = args_1[2];
        if (!(typeof(contextOrig_0) === 'object' && contextOrig_0.currentQueryContext != undefined)) {
          __compactRuntime.typeError('getAccessGrant',
                                     'argument 1 (as invoked from Typescript)',
                                     'luna.compact line 177 char 1',
                                     'CircuitContext',
                                     contextOrig_0)
        }
        if (!(documentId_0.buffer instanceof ArrayBuffer && documentId_0.BYTES_PER_ELEMENT === 1 && documentId_0.length === 32)) {
          __compactRuntime.typeError('getAccessGrant',
                                     'argument 1 (argument 2 as invoked from Typescript)',
                                     'luna.compact line 177 char 1',
                                     'Bytes<32>',
                                     documentId_0)
        }
        if (!(recipientCommitment_0.buffer instanceof ArrayBuffer && recipientCommitment_0.BYTES_PER_ELEMENT === 1 && recipientCommitment_0.length === 32)) {
          __compactRuntime.typeError('getAccessGrant',
                                     'argument 2 (argument 3 as invoked from Typescript)',
                                     'luna.compact line 177 char 1',
                                     'Bytes<32>',
                                     recipientCommitment_0)
        }
        const context = { ...contextOrig_0, gasCost: __compactRuntime.emptyRunningCost() };
        const partialProofData = {
          input: {
            value: _descriptor_0.toValue(documentId_0).concat(_descriptor_0.toValue(recipientCommitment_0)),
            alignment: _descriptor_0.alignment().concat(_descriptor_0.alignment())
          },
          output: undefined,
          publicTranscript: [],
          privateTranscriptOutputs: []
        };
        const result_0 = this._getAccessGrant_0(context,
                                                partialProofData,
                                                documentId_0,
                                                recipientCommitment_0);
        partialProofData.output = { value: _descriptor_2.toValue(result_0), alignment: _descriptor_2.alignment() };
        return { result: result_0, context: context, proofData: partialProofData, gasCost: context.gasCost };
      }
    };
    this.impureCircuits = {
      registerDocument: this.circuits.registerDocument,
      verifyDocument: this.circuits.verifyDocument,
      updateDocument: this.circuits.updateDocument,
      deactivateDocument: this.circuits.deactivateDocument,
      getDocument: this.circuits.getDocument,
      grantAccess: this.circuits.grantAccess,
      revokeAccess: this.circuits.revokeAccess,
      hasAccess: this.circuits.hasAccess,
      getAccessGrant: this.circuits.getAccessGrant
    };
  }
  initialState(...args_0) {
    if (args_0.length !== 1) {
      throw new __compactRuntime.CompactError(`Contract state constructor: expected 1 argument (as invoked from Typescript), received ${args_0.length}`);
    }
    const constructorContext_0 = args_0[0];
    if (typeof(constructorContext_0) !== 'object') {
      throw new __compactRuntime.CompactError(`Contract state constructor: expected 'constructorContext' in argument 1 (as invoked from Typescript) to be an object`);
    }
    if (!('initialPrivateState' in constructorContext_0)) {
      throw new __compactRuntime.CompactError(`Contract state constructor: expected 'initialPrivateState' in argument 1 (as invoked from Typescript)`);
    }
    if (!('initialZswapLocalState' in constructorContext_0)) {
      throw new __compactRuntime.CompactError(`Contract state constructor: expected 'initialZswapLocalState' in argument 1 (as invoked from Typescript)`);
    }
    if (typeof(constructorContext_0.initialZswapLocalState) !== 'object') {
      throw new __compactRuntime.CompactError(`Contract state constructor: expected 'initialZswapLocalState' in argument 1 (as invoked from Typescript) to be an object`);
    }
    const state_0 = new __compactRuntime.ContractState();
    let stateValue_0 = __compactRuntime.StateValue.newArray();
    stateValue_0 = stateValue_0.arrayPush(__compactRuntime.StateValue.newNull());
    stateValue_0 = stateValue_0.arrayPush(__compactRuntime.StateValue.newNull());
    stateValue_0 = stateValue_0.arrayPush(__compactRuntime.StateValue.newNull());
    state_0.data = new __compactRuntime.ChargedState(stateValue_0);
    state_0.setOperation('registerDocument', new __compactRuntime.ContractOperation());
    state_0.setOperation('verifyDocument', new __compactRuntime.ContractOperation());
    state_0.setOperation('updateDocument', new __compactRuntime.ContractOperation());
    state_0.setOperation('deactivateDocument', new __compactRuntime.ContractOperation());
    state_0.setOperation('getDocument', new __compactRuntime.ContractOperation());
    state_0.setOperation('grantAccess', new __compactRuntime.ContractOperation());
    state_0.setOperation('revokeAccess', new __compactRuntime.ContractOperation());
    state_0.setOperation('hasAccess', new __compactRuntime.ContractOperation());
    state_0.setOperation('getAccessGrant', new __compactRuntime.ContractOperation());
    const context = __compactRuntime.createCircuitContext(__compactRuntime.dummyContractAddress(), constructorContext_0.initialZswapLocalState.coinPublicKey, state_0.data, constructorContext_0.initialPrivateState);
    const partialProofData = {
      input: { value: [], alignment: [] },
      output: undefined,
      publicTranscript: [],
      privateTranscriptOutputs: []
    };
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_11.toValue(0n),
                                                                                              alignment: _descriptor_11.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newMap(
                                                          new __compactRuntime.StateMap()
                                                        ).encode() } },
                                       { ins: { cached: false, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_11.toValue(1n),
                                                                                              alignment: _descriptor_11.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newMap(
                                                          new __compactRuntime.StateMap()
                                                        ).encode() } },
                                       { ins: { cached: false, n: 1 } }]);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_11.toValue(2n),
                                                                                              alignment: _descriptor_11.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(0n),
                                                                                              alignment: _descriptor_7.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } }]);
    state_0.data = new __compactRuntime.ChargedState(context.currentQueryContext.state.state);
    return {
      currentContractState: state_0,
      currentPrivateState: context.currentPrivateState,
      currentZswapLocalState: context.currentZswapLocalState
    }
  }
  _persistentHash_0(value_0) {
    const result_0 = __compactRuntime.persistentHash(_descriptor_6, value_0);
    return result_0;
  }
  _persistentHash_1(value_0) {
    const result_0 = __compactRuntime.persistentHash(_descriptor_0, value_0);
    return result_0;
  }
  _secretKey_0(context, partialProofData) {
    const witnessContext_0 = __compactRuntime.createWitnessContext(ledger(context.currentQueryContext.state), context.currentPrivateState, context.currentQueryContext.address);
    const [nextPrivateState_0, result_0] = this.witnesses.secretKey(witnessContext_0);
    context.currentPrivateState = nextPrivateState_0;
    if (!(result_0.buffer instanceof ArrayBuffer && result_0.BYTES_PER_ELEMENT === 1 && result_0.length === 32)) {
      __compactRuntime.typeError('secretKey',
                                 'return value',
                                 'luna.compact line 44 char 1',
                                 'Bytes<32>',
                                 result_0)
    }
    partialProofData.privateTranscriptOutputs.push({
      value: _descriptor_0.toValue(result_0),
      alignment: _descriptor_0.alignment()
    });
    return result_0;
  }
  _computeGrantKey_0(documentId_0, recipientCommitment_0) {
    return this._persistentHash_0([documentId_0, recipientCommitment_0]);
  }
  _registerDocument_0(context,
                      partialProofData,
                      documentId_0,
                      contentHash_0,
                      storageCid_0,
                      ownerCommitment_0,
                      fileType_0,
                      useCase_0)
  {
    const tmp_0 = { contentHash: contentHash_0,
                    storageCid: storageCid_0,
                    ownerCommitment: ownerCommitment_0,
                    fileType: fileType_0,
                    useCase: useCase_0,
                    isActive: true };
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_11.toValue(0n),
                                                                  alignment: _descriptor_11.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(documentId_0),
                                                                                              alignment: _descriptor_0.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_4.toValue(tmp_0),
                                                                                              alignment: _descriptor_4.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    const tmp_1 = 1n;
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_11.toValue(2n),
                                                                  alignment: _descriptor_11.alignment() } }] } },
                                       { addi: { immediate: parseInt(__compactRuntime.valueToBigInt(
                                                              { value: _descriptor_5.toValue(tmp_1),
                                                                alignment: _descriptor_5.alignment() }
                                                                .value
                                                            )) } },
                                       { ins: { cached: true, n: 1 } }]);
    return [];
  }
  _verifyDocument_0(context, partialProofData, documentId_0, providedHash_0) {
    const doc_0 = _descriptor_4.fromValue(__compactRuntime.queryLedgerState(context,
                                                                            partialProofData,
                                                                            [
                                                                             { dup: { n: 0 } },
                                                                             { idx: { cached: false,
                                                                                      pushPath: false,
                                                                                      path: [
                                                                                             { tag: 'value',
                                                                                               value: { value: _descriptor_11.toValue(0n),
                                                                                                        alignment: _descriptor_11.alignment() } }] } },
                                                                             { idx: { cached: false,
                                                                                      pushPath: false,
                                                                                      path: [
                                                                                             { tag: 'value',
                                                                                               value: { value: _descriptor_0.toValue(documentId_0),
                                                                                                        alignment: _descriptor_0.alignment() } }] } },
                                                                             { popeq: { cached: false,
                                                                                        result: undefined } }]).value);
    return this._equal_0(doc_0.contentHash, providedHash_0) && doc_0.isActive;
  }
  _updateDocument_0(context,
                    partialProofData,
                    documentId_0,
                    newContentHash_0,
                    newStorageCid_0)
  {
    const doc_0 = _descriptor_4.fromValue(__compactRuntime.queryLedgerState(context,
                                                                            partialProofData,
                                                                            [
                                                                             { dup: { n: 0 } },
                                                                             { idx: { cached: false,
                                                                                      pushPath: false,
                                                                                      path: [
                                                                                             { tag: 'value',
                                                                                               value: { value: _descriptor_11.toValue(0n),
                                                                                                        alignment: _descriptor_11.alignment() } }] } },
                                                                             { idx: { cached: false,
                                                                                      pushPath: false,
                                                                                      path: [
                                                                                             { tag: 'value',
                                                                                               value: { value: _descriptor_0.toValue(documentId_0),
                                                                                                        alignment: _descriptor_0.alignment() } }] } },
                                                                             { popeq: { cached: false,
                                                                                        result: undefined } }]).value);
    __compactRuntime.assert(this._equal_1(this._persistentHash_1(this._secretKey_0(context,
                                                                                   partialProofData)),
                                          doc_0.ownerCommitment),
                            'Not authorized');
    __compactRuntime.assert(doc_0.isActive, 'Document deleted');
    const tmp_0 = { contentHash: newContentHash_0,
                    storageCid: newStorageCid_0,
                    ownerCommitment: doc_0.ownerCommitment,
                    fileType: doc_0.fileType,
                    useCase: doc_0.useCase,
                    isActive: true };
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_11.toValue(0n),
                                                                  alignment: _descriptor_11.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(documentId_0),
                                                                                              alignment: _descriptor_0.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_4.toValue(tmp_0),
                                                                                              alignment: _descriptor_4.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    return [];
  }
  _deactivateDocument_0(context, partialProofData, documentId_0) {
    const doc_0 = _descriptor_4.fromValue(__compactRuntime.queryLedgerState(context,
                                                                            partialProofData,
                                                                            [
                                                                             { dup: { n: 0 } },
                                                                             { idx: { cached: false,
                                                                                      pushPath: false,
                                                                                      path: [
                                                                                             { tag: 'value',
                                                                                               value: { value: _descriptor_11.toValue(0n),
                                                                                                        alignment: _descriptor_11.alignment() } }] } },
                                                                             { idx: { cached: false,
                                                                                      pushPath: false,
                                                                                      path: [
                                                                                             { tag: 'value',
                                                                                               value: { value: _descriptor_0.toValue(documentId_0),
                                                                                                        alignment: _descriptor_0.alignment() } }] } },
                                                                             { popeq: { cached: false,
                                                                                        result: undefined } }]).value);
    __compactRuntime.assert(this._equal_2(this._persistentHash_1(this._secretKey_0(context,
                                                                                   partialProofData)),
                                          doc_0.ownerCommitment),
                            'Not authorized');
    const tmp_0 = { contentHash: doc_0.contentHash,
                    storageCid: doc_0.storageCid,
                    ownerCommitment: doc_0.ownerCommitment,
                    fileType: doc_0.fileType,
                    useCase: doc_0.useCase,
                    isActive: false };
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_11.toValue(0n),
                                                                  alignment: _descriptor_11.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(documentId_0),
                                                                                              alignment: _descriptor_0.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_4.toValue(tmp_0),
                                                                                              alignment: _descriptor_4.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    return [];
  }
  _getDocument_0(context, partialProofData, documentId_0) {
    return _descriptor_4.fromValue(__compactRuntime.queryLedgerState(context,
                                                                     partialProofData,
                                                                     [
                                                                      { dup: { n: 0 } },
                                                                      { idx: { cached: false,
                                                                               pushPath: false,
                                                                               path: [
                                                                                      { tag: 'value',
                                                                                        value: { value: _descriptor_11.toValue(0n),
                                                                                                 alignment: _descriptor_11.alignment() } }] } },
                                                                      { idx: { cached: false,
                                                                               pushPath: false,
                                                                               path: [
                                                                                      { tag: 'value',
                                                                                        value: { value: _descriptor_0.toValue(documentId_0),
                                                                                                 alignment: _descriptor_0.alignment() } }] } },
                                                                      { popeq: { cached: false,
                                                                                 result: undefined } }]).value);
  }
  _grantAccess_0(context,
                 partialProofData,
                 documentId_0,
                 recipientCommitment_0,
                 encryptedKey_0,
                 nonce_0,
                 senderPublicKey_0)
  {
    const doc_0 = _descriptor_4.fromValue(__compactRuntime.queryLedgerState(context,
                                                                            partialProofData,
                                                                            [
                                                                             { dup: { n: 0 } },
                                                                             { idx: { cached: false,
                                                                                      pushPath: false,
                                                                                      path: [
                                                                                             { tag: 'value',
                                                                                               value: { value: _descriptor_11.toValue(0n),
                                                                                                        alignment: _descriptor_11.alignment() } }] } },
                                                                             { idx: { cached: false,
                                                                                      pushPath: false,
                                                                                      path: [
                                                                                             { tag: 'value',
                                                                                               value: { value: _descriptor_0.toValue(documentId_0),
                                                                                                        alignment: _descriptor_0.alignment() } }] } },
                                                                             { popeq: { cached: false,
                                                                                        result: undefined } }]).value);
    __compactRuntime.assert(this._equal_3(this._persistentHash_1(this._secretKey_0(context,
                                                                                   partialProofData)),
                                          doc_0.ownerCommitment),
                            'Not authorized');
    __compactRuntime.assert(doc_0.isActive, 'Document deleted');
    const grantKey_0 = this._computeGrantKey_0(documentId_0,
                                               recipientCommitment_0);
    const tmp_0 = { encryptedKey: encryptedKey_0,
                    nonce: nonce_0,
                    senderPublicKey: senderPublicKey_0 };
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_11.toValue(1n),
                                                                  alignment: _descriptor_11.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(grantKey_0),
                                                                                              alignment: _descriptor_0.alignment() }).encode() } },
                                       { push: { storage: true,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_2.toValue(tmp_0),
                                                                                              alignment: _descriptor_2.alignment() }).encode() } },
                                       { ins: { cached: false, n: 1 } },
                                       { ins: { cached: true, n: 1 } }]);
    return [];
  }
  _revokeAccess_0(context, partialProofData, documentId_0, recipientCommitment_0)
  {
    const doc_0 = _descriptor_4.fromValue(__compactRuntime.queryLedgerState(context,
                                                                            partialProofData,
                                                                            [
                                                                             { dup: { n: 0 } },
                                                                             { idx: { cached: false,
                                                                                      pushPath: false,
                                                                                      path: [
                                                                                             { tag: 'value',
                                                                                               value: { value: _descriptor_11.toValue(0n),
                                                                                                        alignment: _descriptor_11.alignment() } }] } },
                                                                             { idx: { cached: false,
                                                                                      pushPath: false,
                                                                                      path: [
                                                                                             { tag: 'value',
                                                                                               value: { value: _descriptor_0.toValue(documentId_0),
                                                                                                        alignment: _descriptor_0.alignment() } }] } },
                                                                             { popeq: { cached: false,
                                                                                        result: undefined } }]).value);
    __compactRuntime.assert(this._equal_4(this._persistentHash_1(this._secretKey_0(context,
                                                                                   partialProofData)),
                                          doc_0.ownerCommitment),
                            'Not authorized');
    const grantKey_0 = this._computeGrantKey_0(documentId_0,
                                               recipientCommitment_0);
    __compactRuntime.queryLedgerState(context,
                                      partialProofData,
                                      [
                                       { idx: { cached: false,
                                                pushPath: true,
                                                path: [
                                                       { tag: 'value',
                                                         value: { value: _descriptor_11.toValue(1n),
                                                                  alignment: _descriptor_11.alignment() } }] } },
                                       { push: { storage: false,
                                                 value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(grantKey_0),
                                                                                              alignment: _descriptor_0.alignment() }).encode() } },
                                       { rem: { cached: false } },
                                       { ins: { cached: true, n: 1 } }]);
    return [];
  }
  _hasAccess_0(context, partialProofData, documentId_0, recipientCommitment_0) {
    const grantKey_0 = this._computeGrantKey_0(documentId_0,
                                               recipientCommitment_0);
    return _descriptor_3.fromValue(__compactRuntime.queryLedgerState(context,
                                                                     partialProofData,
                                                                     [
                                                                      { dup: { n: 0 } },
                                                                      { idx: { cached: false,
                                                                               pushPath: false,
                                                                               path: [
                                                                                      { tag: 'value',
                                                                                        value: { value: _descriptor_11.toValue(1n),
                                                                                                 alignment: _descriptor_11.alignment() } }] } },
                                                                      { push: { storage: false,
                                                                                value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(grantKey_0),
                                                                                                                             alignment: _descriptor_0.alignment() }).encode() } },
                                                                      'member',
                                                                      { popeq: { cached: true,
                                                                                 result: undefined } }]).value);
  }
  _getAccessGrant_0(context,
                    partialProofData,
                    documentId_0,
                    recipientCommitment_0)
  {
    const grantKey_0 = this._computeGrantKey_0(documentId_0,
                                               recipientCommitment_0);
    return _descriptor_2.fromValue(__compactRuntime.queryLedgerState(context,
                                                                     partialProofData,
                                                                     [
                                                                      { dup: { n: 0 } },
                                                                      { idx: { cached: false,
                                                                               pushPath: false,
                                                                               path: [
                                                                                      { tag: 'value',
                                                                                        value: { value: _descriptor_11.toValue(1n),
                                                                                                 alignment: _descriptor_11.alignment() } }] } },
                                                                      { idx: { cached: false,
                                                                               pushPath: false,
                                                                               path: [
                                                                                      { tag: 'value',
                                                                                        value: { value: _descriptor_0.toValue(grantKey_0),
                                                                                                 alignment: _descriptor_0.alignment() } }] } },
                                                                      { popeq: { cached: false,
                                                                                 result: undefined } }]).value);
  }
  _equal_0(x0, y0) {
    if (!x0.every((x, i) => y0[i] === x)) { return false; }
    return true;
  }
  _equal_1(x0, y0) {
    if (!x0.every((x, i) => y0[i] === x)) { return false; }
    return true;
  }
  _equal_2(x0, y0) {
    if (!x0.every((x, i) => y0[i] === x)) { return false; }
    return true;
  }
  _equal_3(x0, y0) {
    if (!x0.every((x, i) => y0[i] === x)) { return false; }
    return true;
  }
  _equal_4(x0, y0) {
    if (!x0.every((x, i) => y0[i] === x)) { return false; }
    return true;
  }
}
export function ledger(stateOrChargedState) {
  const state = stateOrChargedState instanceof __compactRuntime.StateValue ? stateOrChargedState : stateOrChargedState.state;
  const chargedState = stateOrChargedState instanceof __compactRuntime.StateValue ? new __compactRuntime.ChargedState(stateOrChargedState) : stateOrChargedState;
  const context = {
    currentQueryContext: new __compactRuntime.QueryContext(chargedState, __compactRuntime.dummyContractAddress()),
    costModel: __compactRuntime.CostModel.initialCostModel()
  };
  const partialProofData = {
    input: { value: [], alignment: [] },
    output: undefined,
    publicTranscript: [],
    privateTranscriptOutputs: []
  };
  return {
    documents: {
      isEmpty(...args_0) {
        if (args_0.length !== 0) {
          throw new __compactRuntime.CompactError(`isEmpty: expected 0 arguments, received ${args_0.length}`);
        }
        return _descriptor_3.fromValue(__compactRuntime.queryLedgerState(context,
                                                                         partialProofData,
                                                                         [
                                                                          { dup: { n: 0 } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_11.toValue(0n),
                                                                                                     alignment: _descriptor_11.alignment() } }] } },
                                                                          'size',
                                                                          { push: { storage: false,
                                                                                    value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(0n),
                                                                                                                                 alignment: _descriptor_7.alignment() }).encode() } },
                                                                          'eq',
                                                                          { popeq: { cached: true,
                                                                                     result: undefined } }]).value);
      },
      size(...args_0) {
        if (args_0.length !== 0) {
          throw new __compactRuntime.CompactError(`size: expected 0 arguments, received ${args_0.length}`);
        }
        return _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                         partialProofData,
                                                                         [
                                                                          { dup: { n: 0 } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_11.toValue(0n),
                                                                                                     alignment: _descriptor_11.alignment() } }] } },
                                                                          'size',
                                                                          { popeq: { cached: true,
                                                                                     result: undefined } }]).value);
      },
      member(...args_0) {
        if (args_0.length !== 1) {
          throw new __compactRuntime.CompactError(`member: expected 1 argument, received ${args_0.length}`);
        }
        const key_0 = args_0[0];
        if (!(key_0.buffer instanceof ArrayBuffer && key_0.BYTES_PER_ELEMENT === 1 && key_0.length === 32)) {
          __compactRuntime.typeError('member',
                                     'argument 1',
                                     'luna.compact line 38 char 1',
                                     'Bytes<32>',
                                     key_0)
        }
        return _descriptor_3.fromValue(__compactRuntime.queryLedgerState(context,
                                                                         partialProofData,
                                                                         [
                                                                          { dup: { n: 0 } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_11.toValue(0n),
                                                                                                     alignment: _descriptor_11.alignment() } }] } },
                                                                          { push: { storage: false,
                                                                                    value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(key_0),
                                                                                                                                 alignment: _descriptor_0.alignment() }).encode() } },
                                                                          'member',
                                                                          { popeq: { cached: true,
                                                                                     result: undefined } }]).value);
      },
      lookup(...args_0) {
        if (args_0.length !== 1) {
          throw new __compactRuntime.CompactError(`lookup: expected 1 argument, received ${args_0.length}`);
        }
        const key_0 = args_0[0];
        if (!(key_0.buffer instanceof ArrayBuffer && key_0.BYTES_PER_ELEMENT === 1 && key_0.length === 32)) {
          __compactRuntime.typeError('lookup',
                                     'argument 1',
                                     'luna.compact line 38 char 1',
                                     'Bytes<32>',
                                     key_0)
        }
        return _descriptor_4.fromValue(__compactRuntime.queryLedgerState(context,
                                                                         partialProofData,
                                                                         [
                                                                          { dup: { n: 0 } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_11.toValue(0n),
                                                                                                     alignment: _descriptor_11.alignment() } }] } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_0.toValue(key_0),
                                                                                                     alignment: _descriptor_0.alignment() } }] } },
                                                                          { popeq: { cached: false,
                                                                                     result: undefined } }]).value);
      },
      [Symbol.iterator](...args_0) {
        if (args_0.length !== 0) {
          throw new __compactRuntime.CompactError(`iter: expected 0 arguments, received ${args_0.length}`);
        }
        const self_0 = state.asArray()[0];
        return self_0.asMap().keys().map(  (key) => {    const value = self_0.asMap().get(key).asCell();    return [      _descriptor_0.fromValue(key.value),      _descriptor_4.fromValue(value.value)    ];  })[Symbol.iterator]();
      }
    },
    accessGrants: {
      isEmpty(...args_0) {
        if (args_0.length !== 0) {
          throw new __compactRuntime.CompactError(`isEmpty: expected 0 arguments, received ${args_0.length}`);
        }
        return _descriptor_3.fromValue(__compactRuntime.queryLedgerState(context,
                                                                         partialProofData,
                                                                         [
                                                                          { dup: { n: 0 } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_11.toValue(1n),
                                                                                                     alignment: _descriptor_11.alignment() } }] } },
                                                                          'size',
                                                                          { push: { storage: false,
                                                                                    value: __compactRuntime.StateValue.newCell({ value: _descriptor_7.toValue(0n),
                                                                                                                                 alignment: _descriptor_7.alignment() }).encode() } },
                                                                          'eq',
                                                                          { popeq: { cached: true,
                                                                                     result: undefined } }]).value);
      },
      size(...args_0) {
        if (args_0.length !== 0) {
          throw new __compactRuntime.CompactError(`size: expected 0 arguments, received ${args_0.length}`);
        }
        return _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                         partialProofData,
                                                                         [
                                                                          { dup: { n: 0 } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_11.toValue(1n),
                                                                                                     alignment: _descriptor_11.alignment() } }] } },
                                                                          'size',
                                                                          { popeq: { cached: true,
                                                                                     result: undefined } }]).value);
      },
      member(...args_0) {
        if (args_0.length !== 1) {
          throw new __compactRuntime.CompactError(`member: expected 1 argument, received ${args_0.length}`);
        }
        const key_0 = args_0[0];
        if (!(key_0.buffer instanceof ArrayBuffer && key_0.BYTES_PER_ELEMENT === 1 && key_0.length === 32)) {
          __compactRuntime.typeError('member',
                                     'argument 1',
                                     'luna.compact line 39 char 1',
                                     'Bytes<32>',
                                     key_0)
        }
        return _descriptor_3.fromValue(__compactRuntime.queryLedgerState(context,
                                                                         partialProofData,
                                                                         [
                                                                          { dup: { n: 0 } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_11.toValue(1n),
                                                                                                     alignment: _descriptor_11.alignment() } }] } },
                                                                          { push: { storage: false,
                                                                                    value: __compactRuntime.StateValue.newCell({ value: _descriptor_0.toValue(key_0),
                                                                                                                                 alignment: _descriptor_0.alignment() }).encode() } },
                                                                          'member',
                                                                          { popeq: { cached: true,
                                                                                     result: undefined } }]).value);
      },
      lookup(...args_0) {
        if (args_0.length !== 1) {
          throw new __compactRuntime.CompactError(`lookup: expected 1 argument, received ${args_0.length}`);
        }
        const key_0 = args_0[0];
        if (!(key_0.buffer instanceof ArrayBuffer && key_0.BYTES_PER_ELEMENT === 1 && key_0.length === 32)) {
          __compactRuntime.typeError('lookup',
                                     'argument 1',
                                     'luna.compact line 39 char 1',
                                     'Bytes<32>',
                                     key_0)
        }
        return _descriptor_2.fromValue(__compactRuntime.queryLedgerState(context,
                                                                         partialProofData,
                                                                         [
                                                                          { dup: { n: 0 } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_11.toValue(1n),
                                                                                                     alignment: _descriptor_11.alignment() } }] } },
                                                                          { idx: { cached: false,
                                                                                   pushPath: false,
                                                                                   path: [
                                                                                          { tag: 'value',
                                                                                            value: { value: _descriptor_0.toValue(key_0),
                                                                                                     alignment: _descriptor_0.alignment() } }] } },
                                                                          { popeq: { cached: false,
                                                                                     result: undefined } }]).value);
      },
      [Symbol.iterator](...args_0) {
        if (args_0.length !== 0) {
          throw new __compactRuntime.CompactError(`iter: expected 0 arguments, received ${args_0.length}`);
        }
        const self_0 = state.asArray()[1];
        return self_0.asMap().keys().map(  (key) => {    const value = self_0.asMap().get(key).asCell();    return [      _descriptor_0.fromValue(key.value),      _descriptor_2.fromValue(value.value)    ];  })[Symbol.iterator]();
      }
    },
    get documentCount() {
      return _descriptor_7.fromValue(__compactRuntime.queryLedgerState(context,
                                                                       partialProofData,
                                                                       [
                                                                        { dup: { n: 0 } },
                                                                        { idx: { cached: false,
                                                                                 pushPath: false,
                                                                                 path: [
                                                                                        { tag: 'value',
                                                                                          value: { value: _descriptor_11.toValue(2n),
                                                                                                   alignment: _descriptor_11.alignment() } }] } },
                                                                        { popeq: { cached: true,
                                                                                   result: undefined } }]).value);
    }
  };
}
const _emptyContext = {
  currentQueryContext: new __compactRuntime.QueryContext(new __compactRuntime.ContractState().data, __compactRuntime.dummyContractAddress())
};
const _dummyContract = new Contract({ secretKey: (...args) => undefined });
export const pureCircuits = {
  computeGrantKey: (...args_0) => {
    if (args_0.length !== 2) {
      throw new __compactRuntime.CompactError(`computeGrantKey: expected 2 arguments (as invoked from Typescript), received ${args_0.length}`);
    }
    const documentId_0 = args_0[0];
    const recipientCommitment_0 = args_0[1];
    if (!(documentId_0.buffer instanceof ArrayBuffer && documentId_0.BYTES_PER_ELEMENT === 1 && documentId_0.length === 32)) {
      __compactRuntime.typeError('computeGrantKey',
                                 'argument 1',
                                 'luna.compact line 55 char 1',
                                 'Bytes<32>',
                                 documentId_0)
    }
    if (!(recipientCommitment_0.buffer instanceof ArrayBuffer && recipientCommitment_0.BYTES_PER_ELEMENT === 1 && recipientCommitment_0.length === 32)) {
      __compactRuntime.typeError('computeGrantKey',
                                 'argument 2',
                                 'luna.compact line 55 char 1',
                                 'Bytes<32>',
                                 recipientCommitment_0)
    }
    return _dummyContract._computeGrantKey_0(documentId_0, recipientCommitment_0);
  }
};
export const contractReferenceLocations =
  { tag: 'publicLedgerArray', indices: { } };
//# sourceMappingURL=index.js.map

/**
 * ZeroReveal / Luna contract tests.
 *
 * Covers all circuits against the three PRD use cases:
 *   A – Airline & Airport Verification
 *   B – International Hackathon Blind Judging
 *   C – Secure Legal Evidence Collection (POCSO / witness protection)
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { NetworkId, setNetworkId } from '@midnight-ntwrk/midnight-js-network-id';
import { pureCircuits } from '../managed/luna-contracts/contract/index.js';
import { LunaSimulator } from './luna-simulator.js';
import { randomBytes, computeOwnerCommitment } from './utils.js';

setNetworkId('undeployed' as NetworkId);

// ── helpers ──────────────────────────────────────────────────────────────────

const makeId = () => randomBytes(32);
const makeHash = () => randomBytes(32);

// ── initial ledger state ──────────────────────────────────────────────────────

describe('Luna contract – initial state', () => {
  it('initialises deterministically for the same key', () => {
    const key = randomBytes(32);
    const a = new LunaSimulator(key);
    const b = new LunaSimulator(key);
    expect(a.getLedger().documentCount).toEqual(b.getLedger().documentCount);
    expect(a.getLedger().documents.isEmpty()).toBe(true);
    expect(a.getLedger().accessGrants.isEmpty()).toBe(true);
  });

  it('starts with zero documents', () => {
    const sim = new LunaSimulator(randomBytes(32));
    const l = sim.getLedger();
    expect(l.documentCount).toEqual(0n);
    expect(l.documents.isEmpty()).toBe(true);
    expect(l.accessGrants.isEmpty()).toBe(true);
  });
});

// ── Use Case A: Airline & Airport Verification ────────────────────────────────

describe('Use Case A – Airline verification (registerDocument / verifyDocument)', () => {
  let sim: LunaSimulator;
  const passportId = makeId();
  const passportHash = makeHash();
  const cid = 'QmPassportEncryptedVaultCid';

  beforeEach(() => {
    sim = new LunaSimulator(randomBytes(32));
  });

  it('registers a passport document and increments documentCount', () => {
    sim.registerDocument(passportId, passportHash, cid, sim.ownerCommitment(), 'passport', 'airline');
    expect(sim.getLedger().documentCount).toEqual(1n);
    expect(sim.getLedger().documents.member(passportId)).toBe(true);
  });

  it('verifies a registered passport with correct hash (green checkmark)', () => {
    sim.registerDocument(passportId, passportHash, cid, sim.ownerCommitment(), 'passport', 'airline');
    expect(sim.verifyDocument(passportId, passportHash)).toBe(true);
  });

  it('rejects verification when hash does not match (anti-spoofing)', () => {
    sim.registerDocument(passportId, passportHash, cid, sim.ownerCommitment(), 'passport', 'airline');
    expect(sim.verifyDocument(passportId, makeHash())).toBe(false);
  });

  it('getDocument returns correct metadata without exposing private key', () => {
    sim.registerDocument(passportId, passportHash, cid, sim.ownerCommitment(), 'passport', 'airline');
    const doc = sim.getDocument(passportId);
    expect(doc.contentHash).toEqual(passportHash);
    expect(doc.storageCid).toEqual(cid);
    expect(doc.fileType).toEqual('passport');
    expect(doc.useCase).toEqual('airline');
    expect(doc.isActive).toBe(true);
    // ownerCommitment is a hash — raw private key is never stored on ledger
    expect(doc.ownerCommitment).toEqual(sim.ownerCommitment());
  });

  it('multiple passengers can each register their own document', () => {
    const sim2 = new LunaSimulator(randomBytes(32));
    const id2 = makeId();
    const hash2 = makeHash();
    sim.registerDocument(passportId, passportHash, cid, sim.ownerCommitment(), 'passport', 'airline');
    sim2.registerDocument(id2, hash2, 'QmOtherCid', sim2.ownerCommitment(), 'passport', 'airline');
    expect(sim.getLedger().documentCount).toEqual(1n);
    expect(sim2.getLedger().documentCount).toEqual(1n);
  });
});

// ── Use Case B: Hackathon Blind Judging (updateDocument / deactivateDocument) ─

describe('Use Case B – Hackathon blind judging (update / deactivate)', () => {
  let sim: LunaSimulator;
  const submissionId = makeId();
  const originalHash = makeHash();
  const updatedHash = makeHash();

  beforeEach(() => {
    sim = new LunaSimulator(randomBytes(32));
    sim.registerDocument(
      submissionId,
      originalHash,
      'QmHackathonSubmissionCid',
      sim.ownerCommitment(),
      'hackathon-submission',
      'hackathon',
    );
  });

  it('owner can update their submission before judging closes', () => {
    sim.updateDocument(submissionId, updatedHash, 'QmUpdatedCid');
    const doc = sim.getDocument(submissionId);
    expect(doc.contentHash).toEqual(updatedHash);
    expect(doc.storageCid).toEqual('QmUpdatedCid');
    expect(doc.isActive).toBe(true);
  });

  it('verification succeeds only for current content hash after update', () => {
    sim.updateDocument(submissionId, updatedHash, 'QmUpdatedCid');
    expect(sim.verifyDocument(submissionId, originalHash)).toBe(false);
    expect(sim.verifyDocument(submissionId, updatedHash)).toBe(true);
  });

  it('non-owner cannot update a submission (geographic/identity bias prevention)', () => {
    const intruder = new LunaSimulator(randomBytes(32));
    intruder.circuitContext = sim.circuitContext;
    intruder.switchUser(randomBytes(32));
    expect(() =>
      intruder.updateDocument(submissionId, makeHash(), 'QmHackedCid'),
    ).toThrow('Not authorized');
  });

  it('owner can deactivate (soft-delete) a disqualified submission', () => {
    sim.deactivateDocument(submissionId);
    const doc = sim.getDocument(submissionId);
    expect(doc.isActive).toBe(false);
    expect(sim.verifyDocument(submissionId, originalHash)).toBe(false);
  });

  it('non-owner cannot deactivate (submission integrity)', () => {
    const intruder = new LunaSimulator(randomBytes(32));
    intruder.circuitContext = sim.circuitContext;
    intruder.switchUser(randomBytes(32));
    expect(() => intruder.deactivateDocument(submissionId)).toThrow('Not authorized');
  });

  it('cannot update a deactivated submission', () => {
    sim.deactivateDocument(submissionId);
    expect(() => sim.updateDocument(submissionId, makeHash(), 'QmNewCid')).toThrow(
      'Document deleted',
    );
  });
});

// ── Use Case C: Secure Legal Evidence (access control circuits) ───────────────

describe('Use Case C – Legal evidence access control (grantAccess / revokeAccess)', () => {
  let ownerSim: LunaSimulator;
  let recipientSim: LunaSimulator;
  const evidenceId = makeId();
  const evidenceHash = makeHash();
  const recipientKey = randomBytes(32);

  beforeEach(() => {
    ownerSim = new LunaSimulator(randomBytes(32));
    recipientSim = new LunaSimulator(recipientKey);

    ownerSim.registerDocument(
      evidenceId,
      evidenceHash,
      'QmSensitiveEvidenceCid',
      ownerSim.ownerCommitment(),
      'legal-evidence',
      'legal-evidence',
    );
  });

  it('access is not granted before an explicit grant', () => {
    const recipientCommitment = computeOwnerCommitment(recipientKey);
    expect(ownerSim.hasAccess(evidenceId, recipientCommitment)).toBe(false);
  });

  it('owner grants access to a specific recipient via wrapped key', () => {
    const recipientCommitment = computeOwnerCommitment(recipientKey);
    ownerSim.grantAccess(
      evidenceId,
      recipientCommitment,
      'encrypted-aes-key-for-recipient',
      'nonce-xyz',
      'sender-pubkey',
    );
    expect(ownerSim.hasAccess(evidenceId, recipientCommitment)).toBe(true);
  });

  it('recipient can retrieve wrapped decryption key after grant', () => {
    const recipientCommitment = computeOwnerCommitment(recipientKey);
    ownerSim.grantAccess(
      evidenceId,
      recipientCommitment,
      'encrypted-aes-key-for-recipient',
      'nonce-xyz',
      'sender-pubkey',
    );
    const grant = ownerSim.getAccessGrant(evidenceId, recipientCommitment);
    expect(grant.encryptedKey).toEqual('encrypted-aes-key-for-recipient');
    expect(grant.nonce).toEqual('nonce-xyz');
    expect(grant.senderPublicKey).toEqual('sender-pubkey');
  });

  it('non-owner cannot grant access to evidence (identity vault protection)', () => {
    const intruder = new LunaSimulator(randomBytes(32));
    intruder.circuitContext = ownerSim.circuitContext;
    intruder.switchUser(randomBytes(32));
    const fakeRecipient = computeOwnerCommitment(randomBytes(32));
    expect(() =>
      intruder.grantAccess(evidenceId, fakeRecipient, 'bad-key', 'bad-nonce', 'bad-pubkey'),
    ).toThrow('Not authorized');
  });

  it('owner can revoke access to protect witness identity', () => {
    const recipientCommitment = computeOwnerCommitment(recipientKey);
    ownerSim.grantAccess(
      evidenceId,
      recipientCommitment,
      'encrypted-aes-key-for-recipient',
      'nonce-xyz',
      'sender-pubkey',
    );
    ownerSim.revokeAccess(evidenceId, recipientCommitment);
    expect(ownerSim.hasAccess(evidenceId, recipientCommitment)).toBe(false);
  });

  it('non-owner cannot revoke access (only issuer controls disclosure)', () => {
    const recipientCommitment = computeOwnerCommitment(recipientKey);
    ownerSim.grantAccess(
      evidenceId,
      recipientCommitment,
      'encrypted-aes-key-for-recipient',
      'nonce-xyz',
      'sender-pubkey',
    );
    const intruder = new LunaSimulator(randomBytes(32));
    intruder.circuitContext = ownerSim.circuitContext;
    intruder.switchUser(randomBytes(32));
    expect(() => intruder.revokeAccess(evidenceId, recipientCommitment)).toThrow(
      'Not authorized',
    );
  });

  it('multiple recipients can be granted independent access slots', () => {
    const r1 = computeOwnerCommitment(randomBytes(32));
    const r2 = computeOwnerCommitment(randomBytes(32));
    ownerSim.grantAccess(evidenceId, r1, 'key1', 'nonce1', 'pk1');
    ownerSim.grantAccess(evidenceId, r2, 'key2', 'nonce2', 'pk2');
    expect(ownerSim.hasAccess(evidenceId, r1)).toBe(true);
    expect(ownerSim.hasAccess(evidenceId, r2)).toBe(true);
  });

  it('revoking one recipient does not affect others (selective disclosure)', () => {
    const r1 = computeOwnerCommitment(randomBytes(32));
    const r2 = computeOwnerCommitment(randomBytes(32));
    ownerSim.grantAccess(evidenceId, r1, 'key1', 'nonce1', 'pk1');
    ownerSim.grantAccess(evidenceId, r2, 'key2', 'nonce2', 'pk2');
    ownerSim.revokeAccess(evidenceId, r1);
    expect(ownerSim.hasAccess(evidenceId, r1)).toBe(false);
    expect(ownerSim.hasAccess(evidenceId, r2)).toBe(true);
  });

  it('cannot grant access on a deactivated evidence document', () => {
    const recipientCommitment = computeOwnerCommitment(recipientKey);
    ownerSim.deactivateDocument(evidenceId);
    expect(() =>
      ownerSim.grantAccess(evidenceId, recipientCommitment, 'key', 'nonce', 'pk'),
    ).toThrow('Document deleted');
  });
});

// ── computeGrantKey pure circuit ──────────────────────────────────────────────

describe('computeGrantKey – composite key determinism', () => {
  it('produces the same key for the same inputs', () => {
    const docId = makeId();
    const recipientCommitment = computeOwnerCommitment(randomBytes(32));
    const k1 = pureCircuits.computeGrantKey(docId, recipientCommitment);
    const k2 = pureCircuits.computeGrantKey(docId, recipientCommitment);
    expect(k1).toEqual(k2);
  });

  it('produces different keys for different recipients', () => {
    const docId = makeId();
    const r1 = computeOwnerCommitment(randomBytes(32));
    const r2 = computeOwnerCommitment(randomBytes(32));
    expect(pureCircuits.computeGrantKey(docId, r1)).not.toEqual(
      pureCircuits.computeGrantKey(docId, r2),
    );
  });
});

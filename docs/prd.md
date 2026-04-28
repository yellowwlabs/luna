# Product Requirements Document (PRD): ZeroReveal & Midnight Core Architecture

## 1. Product Overview
[cite_start]ZeroReveal is a next-generation form and identity verification plugin designed for platforms that require high-assurance identity checks without compromising user privacy[cite: 6]. [cite_start]Traditional forms force users to hand over raw data (like passports or government IDs), creating massive honey-pots for hackers[cite: 7]. [cite_start]ZeroReveal uses Selective Disclosure and Zero-Knowledge Proofs (ZKPs) to allow users to prove specific facts about themselves without exposing the underlying sensitive data to the verifying party[cite: 8]. 

## 2. Core Philosophy
* [cite_start]**Privacy by Design:** Verify the truth of a statement, not the data behind it[cite: 10].
* [cite_start]**Progressive Disclosure:** Only reveal raw data when a specific, pre-agreed condition is met[cite: 11].
* [cite_start]**Blind Processing:** Enable unbiased evaluation by decoupling identity from the submission[cite: 12].

## 3. Supported Use Cases
* [cite_start]**Use Case A: Airline & Airport Verification.** Proves to the airport authority that the passenger is legally allowed to fly, without exposing their exact passport number or home address on the system[cite: 16]. [cite_start]Raw data is encrypted and saved to a secure, decentralized identity vault rather than plaintext servers[cite: 19]. [cite_start]The system uses a ZK Proof to verify valid passports and name matches, displaying only a green checkmark to the agent[cite: 22, 23, 25, 27].
* [cite_start]**Use Case B: International Hackathons.** Collects minimal data upfront to enforce blind judging and eliminate geographic or gender bias[cite: 29, 36]. [cite_start]Participants register using an anonymous ID and generate ZKPs to prove eligibility[cite: 31, 33]. [cite_start]Actual legal and demographic data is only requested and unlocked via a smart-trigger if the participant wins[cite: 38, 39].
* [cite_start]**Use Case C: Secure Legal Evidence Collection.** Systems handling sensitive cases (e.g., under the POCSO Act) require robust privacy to protect victim and witness identities[cite: 159, 173]. [cite_start]Evidence relies heavily on witness testimonies, collaborative evidence, and sensitive records like DNA reports[cite: 166, 169]. [cite_start]Utilizing zero-knowledge architecture ensures that vulnerable statements and identities remain strictly confidential and are not leaked to open systems[cite: 173].

## 4. Technical Architecture

ZeroReveal operates on a three-tier architecture:
* [cite_start]**The Form UI Component:** A lightweight, embeddable web form that handles local encryption before data ever leaves the user's browser[cite: 42, 43].
* [cite_start]**The ZK-Engine:** The cryptographic middle-layer that takes raw data and generates cryptographic proofs based on the platform's verification rules[cite: 44].
* [cite_start]**The Verification API:** The endpoint called by the verifier that returns boolean values based on the proofs, rather than strings of personal data[cite: 45, 46].

### Smart Contract Integration
To keep the on-chain architecture modular and gas-efficient, the contracts are divided into three primary components:
* [cite_start]**IdentityRegistry.sol:** Acts as the source of truth for user identity commitments, storing the hash of the user's data signed by a trusted issuer[cite: 94, 95, 96].
* [cite_start]**ZKVerifier.sol:** Contains the complex cryptographic math required to verify a zk-SNARK or zk-STARK proof[cite: 103, 104].
* [cite_start]**AppGateway.sol:** The business logic layer specific to the use case, which calls the ZKVerifier and changes state if the proof is valid[cite: 107, 108, 109].

## 5. Entity-Relationship (ER) Data Model
Since blockchains use state mapping, the ER model dictates how logical entities interact:
* [cite_start]**User Vault (Off-Chain):** The raw Personally Identifiable Information (PII) stored safely on the user's device[cite: 117].
* [cite_start]**Issuer (Off-Chain/On-Chain):** A trusted entity that signs the User's data[cite: 117].
* [cite_start]**Commitment (On-Chain):** A one-way hash of the User Vault data stored in the Identity Registry[cite: 117].
* [cite_start]**ZK Proof (Ephemeral):** The cryptographic payload submitted to the blockchain[cite: 118].
* [cite_start]**Verification State (On-Chain):** The resulting boolean state in the AppGateway after a proof is verified[cite: 118].

## 6. Blockchain Backend: Midnight.js & Compact

[cite_start]The project utilizes the Compact Language to power smart contracts on the Midnight network[cite: 203]. 
* [cite_start]**Language & Compilation:** Developers write contracts in TypeScript, and the compiler generates the circuits and contract types for the application[cite: 281, 282, 283, 288].
* [cite_start]**Data Structures:** Contracts utilize Maps for large collections and quick retrieval, alongside Lists operating on a LIFO principle[cite: 293, 296, 302, 305].
* [cite_start]**Token Management:** The module architecture supports minting, sending, and receiving tokens[cite: 323, 324, 325]. [cite_start]The system differentiates between new tokens (`CoinInfo`) and tokens that already exist on the contract (`QualifiedCoinInfo`)[cite: 346, 348].
* [cite_start]**State Models:** The ledger level utilizes a UTXO model for parallel, private transactions, while the smart contract level uses a familiar Account model mapping balances to addresses[cite: 404, 408, 411, 412].

## 7. Security, Privacy, and Compliance Restrictions
* [cite_start]**Liability Reduction:** Because the verifying party never actually holds the raw sensitive data, data liability is massively reduced, ensuring GDPR and CCPA compliance[cite: 83].
* [cite_start]**Anti-Spoofing:** All verifiable credentials issued to the vault must be cryptographically signed by a trusted issuer[cite: 84].
* [cite_start]**Circuit Privacy:** All data passed through circuits or returned by a witness is strictly private[cite: 419, 420].
* [cite_start]**Ledger Exposure Rules (CRITICAL):** Data saved in the ledger is public[cite: 421]. [cite_start]Developers must exercise extreme caution when sending data from private states to the public ledger to prevent leaks[cite: 422]. [cite_start]Explicit disclosure functions (e.g., `disclose(getBalance())`) must be utilized[cite: 422, 426].
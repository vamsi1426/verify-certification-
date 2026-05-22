# 🎓 VerifyCert — Blockchain-Based Certificate Verification System

[![EVM Compatible](https://img.shields.io/badge/EVM-Compatible-627EEA?style=for-the-badge&logo=ethereum&logoColor=white)](https://ethereum.org/)
[![Polygon Network](https://img.shields.io/badge/Polygon-Amoy_Testnet-8247E5?style=for-the-badge&logo=polygon&logoColor=white)](https://polygon.technology/)
[![Node.js Backend](https://img.shields.io/badge/Backend-Node.js_/_Express-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![React Frontend](https://img.shields.io/badge/Frontend-React_19_/_Vite-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Database](https://img.shields.io/badge/Database-MongoDB_Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-MIT-F7DF1E?style=for-the-badge)](https://opensource.org/licenses/MIT)

**VerifyCert** is a decentralized, secure, and production-ready academic certificate issuance and verification ecosystem. By anchoring cryptographic certificate hashes on the **Polygon (Ethereum Layer-2)** blockchain and backing certificate storage with **IPFS (InterPlanetary File System)**, VerifyCert eliminates the multi-billion-dollar global problem of certificate forgery and credentials tampering.

---

## 🌟 Executive Overview

VerifyCert introduces a hybrid architecture combining Web2 speed and efficiency with Web3 immutability and trust. Educational institutions can seamlessly register students, issue digital certificates, and manage credentials, while employers, licensing boards, and the general public can instantly verify credentials in seconds—**completely free of transaction fees for the verifier, without requiring a Web3 wallet, and in a self-contained, user-friendly environment.**

### Key Capabilities
*   🔒 **Immutable Cryptographic Proof**: Certificates are hashed using SHA-256 and anchored to an EVM smart contract. Once registered, they are physically impossible to forge, duplicate, or alter.
*   ⚡ **Zero-Friction Public Verification**: Verifiers can instantly check certificate validity by searching for a unique Certificate ID, uploading the raw PDF document, or scanning a dynamic QR code.
*   📂 **Decentralized Storage**: PDFs and student profiles are stored on IPFS using **Pinata** pinning services, guaranteeing high availability and permanent record keeping with a local backup system.
*   🛡️ **Smart Revocation Engine**: Authoritative issuers can instantly revoke certificates in the database and register the revocation on-chain (complete with timestamp and reason) to handle disciplinary or administrative changes.
*   💼 **Role-Based Access Control**: Highly secure dashboards partition workflows for registrar staff and enrolled students.

---

## 📂 System Architecture

VerifyCert uses a **3-Tier Web3 Architecture** designed for high throughput, cost-efficiency, and maximum security:

```
                  ┌──────────────────────────────────────────────┐
                  │            PUBLIC & USER PORTALS             │
                  │   (React 19 + Vite + Tailwind + Framer)      │
                  └──────────────────────┬───────────────────────┘
                                         │
                                   HTTP Requests
                                         │
                                         ▼
                  ┌──────────────────────────────────────────────┐
                  │            EXPRESS API SERVER                │
                  │         (Node.js + Ethers.js + JWT)          │
                  └───────┬──────────────┬──────────────┬────────┘
                          │              │              │
                     Mongoose API    Pinata API    Ethers.js RPC
                          │              │              │
                          ▼              ▼              ▼
                  ┌──────────────┐┌──────────────┐┌──────────────┐
                  │  MONGODB DB  ││  IPFS CLOUD  ││ POLYGON L2   │
                  │ (Active Logs)││ (Stored CIDs)││ (Smart Laws) │
                  └──────────────┘└──────────────┘└──────────────┘
```

1.  **Client Tier (Frontend)**: A rich dashboard application built in React 19 and styled with glassmorphic CSS animations using Tailwind CSS and Framer Motion.
2.  **Logic Tier (Backend)**: An Express API gateway serving business rules, generating secure payloads, computing SHA-256 file hashes, handling token-based JWT authentication, and managing IPFS/Blockchain transactions.
3.  **Trust Tier (Blockchain & DB)**: MongoDB stores active student metadata and system state. The Polygon Smart Contract acts as the final ledger of truth—preventing databases from being manipulated or hacked to fabricate qualifications.

---

## 🔄 Workflow Diagrams

### 1. Certificate Issuance Flow

Below is the sequence diagram illustrating how a certificate is generated, hashed, decentralized on IPFS, anchored on Polygon, and persisted to MongoDB:

```mermaid
sequenceDiagram
    autonumber
    actor Staff as Staff Admin
    participant Client as React Client
    participant Server as Express Server
    participant DB as MongoDB
    participant IPFS as IPFS / Pinata
    participant BC as Polygon (VerifyCert.sol)

    Staff->>Client: Fills issue form, uploads PDF & photo
    Client->>Server: POST /api/certificates (multipart/form-data)
    Note over Server: Compute SHA-256 Hash of PDF
    Server->>IPFS: Upload PDF & Photo to Pinata
    IPFS-->>Server: Return IPFS CIDs (pdfHash, photoHash)
    Server->>BC: contract.issueCertificate(certId, pdfHash, photoHash)
    BC-->>Server: Mining confirmation (Tx Hash)
    Server->>DB: Save record (hashes, Tx Hash, status)
    Server-->>Client: 201 Created (Success & Verification URL)
    Client-->>Staff: Display confirmation with Tx Hash
```

---

### 2. Certificate Verification Flow

This flowchart describes the precise path taken when a third party attempts to verify a credential on the platform:

```mermaid
flowchart TD
    A[Verifier visits /verify] --> B{Choose Verification Method}
    B -->|Method 1: Enter Certificate ID| C[Request GET /api/certificates/verify/:id]
    B -->|Method 2: Upload PDF File| D[Compute SHA-256 Hash of PDF]
    D --> E[Search MongoDB for matching pdfHash]
    B -->|Method 3: Scan QR Code| F[Redirects to /verify?id=CERT-ID]
    
    C --> G{Record exists in DB?}
    E --> G
    F --> C
    
    G -->|No| H[Display: Certificate Invalid / Not Found]
    G -->|Yes| I{Is Certificate Revoked?}
    
    I -->|Yes| J[Display: Revoked with Timestamp & Reason]
    I -->|No| K[Query Polygon Blockchain via RPC]
    
    K --> L{Does hash match smart contract registry?}
    L -->|No| M[Display: Verification Failure / Tampering Detected]
    L -->|Yes| N[Display: Certificate Verified & Valid - Show metadata, IPFS hashes, & Tx link]
```

---

## 🚪 Roles & Interactive Portals

VerifyCert segmentizes operations into three discrete portals, each offering a secure environment customized for its stakeholders:

### 1. 🔍 Public Verification Portal (Zero Authentication)
Designed for employers, recruiters, universities, and government agencies to perform instant validation.
*   **Key Actions & Features**:
    *   **Certificate ID Verification**: Verifiers input the alphanumeric identifier (e.g., `CERT-JLI42...`) to retrieve the entire student record instantly.
    *   **Drag-and-Drop PDF Verification**: Verifiers drop the raw PDF certificate onto a secure landing field. The backend computes the file's SHA-256 signature and searches the smart contract database. If even a single character or metadata byte of the PDF was altered, the verification fails immediately.
    *   **Interactive QR Code Scanning**: Mobile devices scan the QR code embedded on printed certificates, routing directly to the secure verification view.
    *   **On-Chain Explorer Integration**: Provides direct links to **PolygonScan** to view block numbers, transaction times, gas costs, and the raw smart contract receipts.

---

### 2. 🛡️ Staff Administration Portal (Role-Based Access)
A highly secured environment reserved for registrars, deans, and administrative heads.
*   **Key Actions & Features**:
    *   **Issue Cryptographic Credentials**: Enter student roll numbers, details, and grades, upload the official PDF and photo, and anchor the resulting cryptographic hash to the blockchain in one click.
    *   **Dynamic Student Lifecycle Manager**: Register new students, update contact records, sort student rosters by branch or section, and maintain profile consistency.
    *   **Universal Certificate Directory**: Monitor all issued certificates, view verification statuses, and download administrative files.
    *   **On-Chain Revocation Engine**: Revoke a certificate in real time. Administrators write the reason (e.g., academic fraud, administrative error) directly to the smart contract registry, changing the token state from active to revoked.
    *   **Activity Audit Trail**: Keep detailed logs of which administrator logged in, what credentials they issued, and when modifications were made.

---

### 3. 🎓 Student Dashboard Portal (Authenticated Student View)
A self-service, personalized platform tailored for students to showcase and share their accomplishments.
*   **Key Actions & Features**:
    *   **Credential Wallet**: View a clean list of all certificates issued in their name.
    *   **Metamask / Web3 Wallet Binding**: Students can link their personal Ethereum wallets to cryptographically bind their student profile to their public key.
    *   **One-Click Share Utility**: Export pre-formatted verification links directly to LinkedIn, online portfolios, or digital CVs.
    *   **PDF Exporter**: Direct access to download high-resolution PDF certificate formats stored securely on the local network or IPFS.
    *   **Transaction Receipts**: View transaction details and block confirmations for all individual certifications.

---

## 🛠️ Technology Stack

| Layer | Component | Technology Used | Description |
| :--- | :--- | :--- | :--- |
| **Frontend** | Framework | **React 19** & **Vite** | Modern, fast rendering, highly-responsive client |
| | Styling | **Tailwind CSS** | Premium glassmorphism design with responsive grid |
| | Motion | **Framer Motion** | Fluid animations, micro-transitions, page swipes |
| | Interfacing | **Axios** & **Ethers.js** | Bridge for API endpoints and client-side RPC queries |
| **Backend** | Framework | **Node.js** & **Express.js** | Fast, asynchronous REST API gateway |
| | DB Model | **Mongoose** (MongoDB) | Structured schema validation and student registers |
| | Security | **JWT (JSON Web Tokens)** | Stateless role-based login and session security |
| | File Engine | **Multer** & **Crypto** | File buffer handling and SHA-256 signature computation |
| **Web3** | Smart Contract| **Solidity (v0.8.19)** | Object-oriented programming language for EVM |
| | Tooling | **Hardhat** | Development environment, compiling, and testing scripts |
| | Network | **Polygon Amoy Testnet** | Low gas cost EVM-compatible Polygon network |
| | Decentralized | **IPFS / Pinata** | Encrypted peer-to-peer storage of certificate files |

---

## 🔒 Security Configuration & Environment Variables

VerifyCert stores all cryptographic keys, API tokens, and server secrets securely outside of source code inside a root-level `.env` file. 

> [!WARNING]
> Never check `.env` files into a public repository. The project's `.gitignore` is fully pre-configured to block `.env` files from being tracked.

To deploy the project, create a file named `.env` in your `server/` directory and configure the variables as shown in `server/.env.example`:

```env
# MongoDB Atlas Database Connection
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/verifycert?retryWrites=true&w=majority

# Server Parameters
PORT=5000
NODE_ENV=development

# JWT Secret Key
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# IPFS Pinata Service Credentials
PINATA_API_KEY=your_pinata_api_key
PINATA_SECRET_KEY=your_pinata_secret_key

# Polygon EVM Blockchain Configuration
BLOCKCHAIN_NETWORK=polygon-amoy
RPC_URL=https://rpc-amoy.polygon.technology/
PRIVATE_KEY=your_wallet_private_key
CONTRACT_ADDRESS=your_deployed_contract_address
```

---

## 🚀 Step-by-Step Installation & Launch Guide

### Prerequisites
*   [Node.js](https://nodejs.org/) (version 18 or above)
*   [MongoDB Atlas](https://www.mongodb.com/atlas/database) cluster or a local MongoDB database instance
*   An EVM-compatible wallet (e.g. MetaMask) with some free Polygon Amoy testnet tokens

### 1. Clone & Set Up Directory

```bash
# Clone the repository
git clone https://github.com/vamsi1426/verify-certification-.git
cd verify-certification-
```

### 2. Configure Dependencies

Run installation scripts in two separate terminals:

```bash
# Terminal 1: Install Backend dependencies
cd server
npm install

# Terminal 2: Install Frontend dependencies
cd client
npm install
```

### 3. Deploy the Smart Contract (Optional / Blockchain Setup)

If you are deploying a custom contract to the Polygon network:

```bash
cd blockchain
npm install

# Compile the Solidity code
npx hardhat compile

# Run the deployment script on the network
npx hardhat run scripts/deploy.js --network amoy
```
Copy the printed `CONTRACT_ADDRESS` and update it in your `server/.env` file.

### 4. Boot the Servers

```bash
# Terminal 1: Launch Node.js Backend Server
cd server
npm run dev

# Terminal 2: Launch Vite React Development Client
cd client
npm run dev
```

*   **Public Frontend**: `http://localhost:5173`
*   **Express API Backend**: `http://localhost:5000`

---

## ⚖️ License

Distributed under the **MIT License**. See `LICENSE` for more information.

---

_Built with ❤️ for a secure, tamper-proof, and transparent academic future._

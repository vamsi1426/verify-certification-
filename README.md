# 🎓 VerifyCert - Blockchain Certificate Verification System

**VerifyCert** is a production-ready, decentralized academic certificate verification system. It solves the problem of forged certificates by anchoring student records immutably on the **Polygon (Ethereum Layer 2)** blockchain using smart contracts.

---

## ✨ Key Features & Tech Stack

### 🚀 Core Capabilities

- **Tamper-Proof Issuance**: Certificates are anchored on the Polygon blockchain.
- **Instant Verification**: Public portal to verify via ID, QR code, or PDF upload.
- **Decentralized Storage**: PDF and photo metadata backed by IPFS.
- **Role-Based Dashboards**: Secure portals for Staff (issuance) and Students (viewing).

### 🛠️ Technology Stack

- **Frontend (Client)**: React 19, Vite, Tailwind CSS, Framer Motion (Glassmorphism design).
- **Backend (Server)**: Node.js, Express.js, MongoDB Atlas, JWT Auth, Multer (file uploads).
- **Blockchain**: Solidity Smart Contracts, Hardhat, Ethers.js, Polygon Amoy Testnet.

---

## WorkFlow Diagrams

![Certificate Issuance Flow](./docs/images/issue_flow.png)
![Certificate Verification Flow](./docs/images/verify_flow.png)

---

## 🧠 Architecture & Logic (How It Works)

The project follows a **3-Tier Web3 Architecture**:

1. **Phase 1: Blockchain Foundation**:
   The Solidity Smart Contract (`VerifyCert.sol`) dictates the immutable rules for issuing and revoking certificates.
2. **Phase 2: Backend Logic**:
   Node.js acts as the traffic controller. When a certificate is issued, the backend generates a PDF, hashes it, anchors the hash to the blockchain via `ethers.js`, and saves the metadata to MongoDB.
3. **Phase 3: Frontend Interface**:
   React provides the user-friendly dashboards for staff to manage students and issue certificates, and for the public to instantly verify them.

---

## 📂 Project Structure & File Roles

```text
verifycert/
├── blockchain/              # The Foundation (Smart Contracts)
│   ├── contracts/           # VerifyCert.sol (The core logic/rules)
│   └── scripts/             # Deployment scripts for Polygon
│
├── server/                  # The Brain (Node.js + Express)
│   ├── index.js             # Server entry point
│   ├── .env                 # Secrets (Database URL, Private Keys)
│   ├── models/              # MongoDB Schemas (User.js, Certificate.js)
│   ├── routes/              # API Endpoints (auth, students, certificates)
│   └── utils/               # blockchain.js (ethers.js connection to Polygon)
│
└── client/                  # The Face (React Frontend)
    ├── src/App.jsx          # Frontend Routing
    ├── src/services/api.js  # The bridge between Frontend and Backend
    ├── src/components/      # Reusable UI (Navbar, Backgrounds)
    └── src/pages/           # Screens (VerifyPage, Login, Dashboards)
```

| File / Component              | Role                                                | Analogy             |
| :---------------------------- | :-------------------------------------------------- | :------------------ |
| `VerifyCert.sol`              | **The Law**. Immutable rules of the system.         | The Constitution.   |
| `server/index.js`             | **The Traffic Controller**. Directs requests.       | The Receptionist.   |
| `models/Certificate.js`       | **The Filing Cabinet**. How data is structured.     | A Form Template.    |
| `routes/certificates.js`      | **The Worker**. Does the actual processing.         | The Clerk.          |
| `client/pages/VerifyPage.jsx` | **The Public Counter**. Where users check validity. | The Service Window. |

---

## 🚀 Quick Start Guide

### 1. Install Dependencies

Open two terminals.

```bash
# Terminal 1: Backend
cd server
npm install

# Terminal 2: Frontend
cd client
npm install
```

### 2. Configure Environment Variables

Create a `server/.env` file:

```env
PORT=5000
MONGODB_URI=your_mongodb_cluster_url
JWT_SECRET=your_jwt_secret_key
# Blockchain Keys
PRIVATE_KEY=your_wallet_private_key
POLYGON_RPC_URL=your_rpc_url
CONTRACT_ADDRESS=your_deployed_contract
```

### 3. Start the Application

```bash
# Terminal 1
cd server && npm run dev

# Terminal 2
cd client && npm run dev
```

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:5000

---

## 📊 Core API Endpoints

- **Auth**: `POST /api/auth/login`, `POST /api/auth/register`
- **Students**: `GET /api/students` (with advanced filters), `POST /api/students`
- **Certificates**: `POST /api/certificates` (Issue), `GET /api/certificates/verify/:id` (Verify)

---

## 📚 Further Documentation

For more detailed information, please check the following guides:

- **[QUICK_START.md](./QUICK_START.md)** - Detailed 3-step setup guide.
- **[IMPLEMENTATION_GUIDE.md](./IMPLEMENTATION_GUIDE.md)** - Code-level integration guide.
- **[UPDATE_SUMMARY.md](./UPDATE_SUMMARY.md)** - Complete list of changes and features.

---

_Built with ❤️ for secure and decentralized education._

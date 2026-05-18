# 🎓 VerifyCert - Blockchain-Based Certificate Verification System

Welcome to **VerifyCert**! This is a complete, secure, and decentralized academic certificate verification system. It solves the widespread problem of fake certificates by anchoring student records immutably on the **Polygon (Ethereum Layer 2)** blockchain.

---

## 📖 Project Overview

**VerifyCert** ensures that academic credentials are tamper-proof and instantly verifiable. Once a university or institution issues a certificate through this platform, its unique cryptographic hash is stored on the blockchain. Anyone (employers, other universities, etc.) can then verify the authenticity of the certificate without needing to contact the issuing institution directly.

### ✨ Key Features
- **Tamper-Proof Records**: Certificates are anchored on the blockchain. Once issued, they cannot be altered or forged.
- **Instant Verification**: Anyone can verify a certificate via its unique ID, scanning a QR code, or directly uploading the PDF document.
- **Decentralized Trust**: Relies on a smart contract for ground truth, removing a single point of failure.
- **Role-Based Dashboards**: Dedicated portals for Students to view their certificates and for Staff/Admins to issue new ones.
- **Automated PDF Generation**: Automatically generates professional certificate PDFs upon issuance.

---

## 🛠️ Technology Stack

This project is built using a modern **Web3 3-Tier Architecture**:

### 1. Frontend (Client)
- **Framework**: React.js (built with Vite for speed)
- **Styling**: Tailwind CSS (for responsive, modern UI)
- **Routing**: React Router DOM
- **HTTP Client**: Axios

### 2. Backend (Server)
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (Mongoose ORM)
- **File Storage**: Local file system (for PDFs) / IPFS (optional)
- **Authentication**: JWT (JSON Web Tokens)

### 3. Blockchain Layer
- **Network**: Polygon (Ethereum Layer 2)
- **Smart Contracts**: Solidity
- **Development Environment**: Hardhat
- **Web3 Integration**: Ethers.js

---

## 🧠 Architecture & Logic

1. **Issuance**: 
   - A Staff member logs in and fills out the student's details.
   - The backend generates a PDF certificate and calculates its unique cryptographic hash.
   - The backend interacts with the smart contract to store this hash on the Polygon blockchain.
   - The certificate data is saved to MongoDB for easy frontend access.
2. **Verification**: 
   - A Verifier visits the public verification page.
   - They enter the Certificate ID or upload the PDF.
   - If a PDF is uploaded, the frontend/backend calculates its hash and compares it against the blockchain record.
   - If the hashes match, the certificate is 100% authentic.

---

## 📂 Project Structure

```text
verifycert/
├── blockchain/         # Smart Contracts and Hardhat configuration
│   ├── contracts/      # VerifyCert.sol (The core logic)
│   └── scripts/        # Deployment scripts
├── server/             # Node.js + Express Backend
│   ├── models/         # MongoDB Schemas (User, Certificate)
│   ├── routes/         # API Endpoints (Auth, Certificates, Students)
│   ├── utils/          # Helper functions (blockchain.js with ethers.js)
│   └── index.js        # Server entry point
└── client/             # React Frontend (You are here!)
    ├── src/
    │   ├── components/ # Reusable UI elements (Navbar, Backgrounds)
    │   ├── pages/      # Application views (Dashboard, Verify, Login)
    │   └── services/   # API communication logic
    └── package.json    # Frontend dependencies
```

---

## 🚀 How to Run the Project Locally

### Prerequisites
- [Node.js](https://nodejs.org/) (v16 or higher)
- [MongoDB](https://www.mongodb.com/) (Local instance or MongoDB Atlas)
- [MetaMask](https://metamask.io/) extension (for interacting with the blockchain, optional for just viewing)

### Step 1: Setup the Backend
1. Open a terminal and navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `server` directory with the following keys:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   # Blockchain configs
   PRIVATE_KEY=your_wallet_private_key
   POLYGON_RPC_URL=your_polygon_rpc_url
   CONTRACT_ADDRESS=deployed_smart_contract_address
   ```
4. Start the backend server:
   ```bash
   npm run dev
   ```

### Step 2: Setup the Frontend
1. Open a new terminal and navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the React development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to `http://localhost:5173` (or the port Vite provides).

---

## 💡 Uses for this Project
- **Universities & Colleges**: Issue digital degrees that are instantly verifiable by employers.
- **Bootcamps & Online Courses**: Provide cryptographic proof of completion to students.
- **Corporate Training**: Track and verify employee certifications securely.
- **Hackathon Portfolio**: A complete full-stack Web3 project demonstrating integration between React, Node.js, MongoDB, and Ethereum/Polygon smart contracts.

---
*Built with ❤️ for secure and decentralized education.*

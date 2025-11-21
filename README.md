# VerifyCert - Blockchain-Based Academic Certificate Verification

## Project Structure

- **`/client`**: React + Vite + Tailwind CSS Frontend.
- **`/server`**: Node.js + Express + MongoDB Backend.
- **`/blockchain`**: Hardhat + Solidity Smart Contracts.

## Setup Instructions

### 1. Blockchain Setup
```bash
cd blockchain
npm install
npx hardhat compile
# To deploy locally:
npx hardhat node
npx hardhat run scripts/deploy.js --network localhost
```

### 2. Backend Setup
```bash
cd server
npm install
# Create a .env file with:
# MONGODB_URI=mongodb://localhost:27017/verifycert
# PORT=5000
npm start
```

### 3. Frontend Setup
```bash
cd client
npm install
npm run dev
```

## Features
- **Antigravity UI**: Premium animated background.
- **Verification**: Verify by ID, PDF Upload, or QR Code.
- **Staff Dashboard**: Issue certificates (Mock UI ready).
- **Smart Contract**: `VerifyCert.sol` for anchoring hashes.

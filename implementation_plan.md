# VerifyCert Implementation Plan

## 1. Project Structure & Initialization
- Create a monorepo-style structure:
    - `/client`: React + Vite frontend
    - `/server`: Node.js + Express backend
    - `/blockchain`: Hardhat smart contract project
- Initialize git repository.

## 2. Blockchain Development (`/blockchain`)
- Initialize Hardhat project.
- Create `VerifyCert.sol`:
    - Struct `Certificate`: id, studentName, course, issuer, ipfsHash, issueDate, isValid.
    - Mapping `certificates`.
    - Functions: `issueCertificate`, `revokeCertificate`, `verifyCertificate`.
- Write deployment script.
- Write basic tests.

## 3. Backend Development (`/server`)
- Initialize Node.js project.
- Install dependencies: `express`, `mongoose`, `cors`, `dotenv`, `multer`, `ethers`, `ipfs-http-client`, `jsonwebtoken`, `bcryptjs`.
- Setup MongoDB connection.
- Create Models: `User` (Staff/Student), `Certificate`.
- Create Routes:
    - `/auth`: Login/Signup.
    - `/certificates`: Issue, Fetch, Revoke.
    - `/upload`: Handle file uploads to IPFS.

## 4. Frontend Development (`/client`)
- Initialize Vite + React project.
- Install Tailwind CSS.
- Install dependencies: `ethers`, `axios`, `react-router-dom`, `framer-motion` (for animations), `html5-qrcode`.
- **Design System**:
    - Configure Tailwind with custom colors (Deep Indigo, Cyan).
    - Create `AntigravityBackground` component.
- **Pages**:
    - `LandingPage`: Hero, Features.
    - `VerifyPage`: Inputs for ID/PDF/QR.
    - `Dashboard`: Staff/Student views.

## 5. Integration
- Connect Frontend to Backend APIs.
- Connect Backend to Blockchain (using private key for admin actions).
- Verify flow: Issue -> IPFS -> Blockchain -> Verify.

## 6. Polish
- Add animations (Framer Motion).
- Ensure responsive design.

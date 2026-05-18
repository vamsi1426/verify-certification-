import { ethers } from 'ethers';
import fs from 'fs';
import path from 'path';

// Load contract ABI (you'll need to compile your smart contract first)
const contractABI = [
    "function issueCertificate(string memory certificateId, string memory ipfsHashPdf, string memory ipfsHashPhoto) public returns (uint256)",
    "function verifyCertificate(string memory certificateId) public view returns (bool, string memory, string memory, uint256, bool)",
    "function revokeCertificate(string memory certificateId) public",
    "event CertificateIssued(string indexed certificateId, string ipfsHashPdf, string ipfsHashPhoto, uint256 timestamp)",
    "event CertificateRevoked(string indexed certificateId, uint256 timestamp)"
];

let provider;
let wallet;
let contract;

/**
 * Initialize blockchain connection
 */
export const initBlockchain = () => {
    try {
        // Connect to Polygon network
        provider = new ethers.JsonRpcProvider(process.env.RPC_URL || 'https://rpc-amoy.polygon.technology/');
        
        // Create wallet from private key
        if (process.env.PRIVATE_KEY) {
            wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
            
            // Connect to contract
            if (process.env.CONTRACT_ADDRESS) {
                contract = new ethers.Contract(process.env.CONTRACT_ADDRESS, contractABI, wallet);
                console.log('Blockchain initialized successfully');
            } else {
                console.warn('CONTRACT_ADDRESS not set. Blockchain features disabled.');
            }
        } else {
            console.warn('PRIVATE_KEY not set. Blockchain features disabled.');
        }
    } catch (error) {
        console.error('Blockchain initialization error:', error);
    }
};

/**
 * Anchor certificate to blockchain
 * @param {string} certificateId - Certificate ID
 * @param {string} ipfsHashPdf - IPFS hash of PDF
 * @param {string} ipfsHashPhoto - IPFS hash of photo
 * @returns {Promise<string>} - Transaction hash
 */
export const anchorToBlockchain = async (certificateId, ipfsHashPdf, ipfsHashPhoto) => {
    try {
        if (!contract) {
            throw new Error('Blockchain not initialized. Please set PRIVATE_KEY and CONTRACT_ADDRESS in .env');
        }

        console.log('Anchoring certificate to blockchain:', certificateId);
        
        const tx = await contract.issueCertificate(certificateId, ipfsHashPdf, ipfsHashPhoto);
        console.log('Transaction sent:', tx.hash);
        
        const receipt = await tx.wait();
        console.log('Transaction confirmed:', receipt.hash);
        
        return receipt.hash;
    } catch (error) {
        console.error('Blockchain anchoring error:', error);
        throw new Error('Failed to anchor to blockchain: ' + error.message);
    }
};

/**
 * Verify certificate on blockchain
 * @param {string} certificateId - Certificate ID
 * @returns {Promise<object>} - Verification result
 */
export const verifyOnBlockchain = async (certificateId) => {
    try {
        if (!contract) {
            throw new Error('Blockchain not initialized');
        }

        const [exists, ipfsHashPdf, ipfsHashPhoto, timestamp, isRevoked] = await contract.verifyCertificate(certificateId);
        
        return {
            exists,
            ipfsHashPdf,
            ipfsHashPhoto,
            timestamp: Number(timestamp),
            isRevoked
        };
    } catch (error) {
        console.error('Blockchain verification error:', error);
        throw new Error('Failed to verify on blockchain');
    }
};

/**
 * Revoke certificate on blockchain
 * @param {string} certificateId - Certificate ID
 * @returns {Promise<string>} - Transaction hash
 */
export const revokeOnBlockchain = async (certificateId) => {
    try {
        if (!contract) {
            throw new Error('Blockchain not initialized');
        }

        const tx = await contract.revokeCertificate(certificateId);
        const receipt = await tx.wait();
        
        return receipt.hash;
    } catch (error) {
        console.error('Blockchain revocation error:', error);
        throw new Error('Failed to revoke on blockchain');
    }
};

/**
 * Get gas price
 * @returns {Promise<string>} - Gas price in Gwei
 */
export const getGasPrice = async () => {
    try {
        const feeData = await provider.getFeeData();
        return ethers.formatUnits(feeData.gasPrice, 'gwei');
    } catch (error) {
        console.error('Gas price error:', error);
        return '0';
    }
};

// Initialize on module load


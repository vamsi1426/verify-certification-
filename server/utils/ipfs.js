import { create } from 'ipfs-http-client';
import fs from 'fs';

// Initialize IPFS client (using Pinata or Infura)
const projectId = process.env.PINATA_API_KEY || process.env.INFURA_PROJECT_ID;
const projectSecret = process.env.PINATA_SECRET_KEY || process.env.INFURA_PROJECT_SECRET;

let ipfsClient;

if (process.env.PINATA_API_KEY) {
    // Using Pinata
    ipfsClient = create({
        host: 'api.pinata.cloud',
        port: 443,
        protocol: 'https',
        headers: {
            pinata_api_key: process.env.PINATA_API_KEY,
            pinata_secret_api_key: process.env.PINATA_SECRET_KEY
        }
    });
} else if (process.env.INFURA_PROJECT_ID) {
    // Using Infura
    const auth = 'Basic ' + Buffer.from(projectId + ':' + projectSecret).toString('base64');
    ipfsClient = create({
        host: 'ipfs.infura.io',
        port: 5001,
        protocol: 'https',
        headers: {
            authorization: auth
        }
    });
} else {
    // Local IPFS node
    ipfsClient = create({
        host: 'localhost',
        port: 5001,
        protocol: 'http'
    });
}

/**
 * Upload file to IPFS
 * @param {string} filePath - Path to the file
 * @returns {Promise<string>} - IPFS hash
 */
export const uploadToIPFS = async (filePath) => {
    try {
        const fileBuffer = fs.readFileSync(filePath);
        const result = await ipfsClient.add(fileBuffer);
        console.log('File uploaded to IPFS:', result.path);
        return result.path; // Returns the IPFS hash
    } catch (error) {
        console.error('IPFS upload error:', error);
        throw new Error('Failed to upload to IPFS');
    }
};

/**
 * Get file from IPFS
 * @param {string} hash - IPFS hash
 * @returns {Promise<Buffer>} - File buffer
 */
export const getFromIPFS = async (hash) => {
    try {
        const chunks = [];
        for await (const chunk of ipfsClient.cat(hash)) {
            chunks.push(chunk);
        }
        return Buffer.concat(chunks);
    } catch (error) {
        console.error('IPFS retrieval error:', error);
        throw new Error('Failed to retrieve from IPFS');
    }
};

/**
 * Pin file to IPFS (keep it permanently)
 * @param {string} hash - IPFS hash
 * @returns {Promise<void>}
 */
export const pinToIPFS = async (hash) => {
    try {
        await ipfsClient.pin.add(hash);
        console.log('File pinned to IPFS:', hash);
    } catch (error) {
        console.error('IPFS pin error:', error);
        throw new Error('Failed to pin to IPFS');
    }
};

import { ethers } from 'ethers';
import fs from 'fs';
import path from 'path';
import solc from 'solc';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const deploy = async () => {
    try {
        console.log('Compiling contract...');
        const contractPath = path.resolve(__dirname, '../contracts/CertificateRegistry.sol');
        const source = fs.readFileSync(contractPath, 'utf8');

        const input = {
            language: 'Solidity',
            sources: {
                'CertificateRegistry.sol': {
                    content: source,
                },
            },
            settings: {
                outputSelection: {
                    '*': {
                        '*': ['*'],
                    },
                },
            },
        };

        const output = JSON.parse(solc.compile(JSON.stringify(input)));
        
        if (output.errors) {
            output.errors.forEach(err => {
                console.error(err.formattedMessage);
            });
            if (output.errors.some(err => err.severity === 'error')) {
                throw new Error('Compilation failed');
            }
        }

        const contractFile = output.contracts['CertificateRegistry.sol']['CertificateRegistry'];
        const bytecode = contractFile.evm.bytecode.object;
        const abi = contractFile.abi;

        console.log('Connecting to Polygon Amoy...');
        const provider = new ethers.JsonRpcProvider('https://rpc-amoy.polygon.technology/');
        const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);

        console.log(`Deploying from: ${wallet.address}`);
        
        const factory = new ethers.ContractFactory(abi, bytecode, wallet);
        const contract = await factory.deploy();
        
        console.log('Waiting for deployment transaction...');
        await contract.waitForDeployment();

        const contractAddress = await contract.getAddress();
        console.log(`\n✅ Contract Deployed Successfully!`);
        console.log(`Address: ${contractAddress}`);
        console.log(`\n👉 Please update your .env file with this address:`);
        console.log(`CONTRACT_ADDRESS=${contractAddress}`);

    } catch (error) {
        console.error('Deployment failed:', error);
    }
};

deploy();

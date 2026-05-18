import { ethers } from 'ethers';
import dotenv from 'dotenv';
dotenv.config();

const checkBalance = async () => {
    try {
        const provider = new ethers.JsonRpcProvider('https://rpc-amoy.polygon.technology/');
        const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);
        
        const address = wallet.address;
        console.log('Wallet Address:', address);
        
        const balance = await provider.getBalance(address);
        console.log('Balance:', ethers.formatEther(balance), 'MATIC');
        
        if (balance === 0n) {
            console.log('\n⚠️  WARNING: You have 0 MATIC.');
            console.log('You need MATIC to deploy the contract and issue certificates.');
            console.log('Please get free testnet MATIC from: https://faucet.polygon.technology/');
        } else {
            console.log('\n✅ You have funds! Ready to deploy.');
        }
    } catch (error) {
        console.error('Error:', error.message);
    }
};

checkBalance();

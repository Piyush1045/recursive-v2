const express = require('express');
const cors = require('cors');
const QRCode = require('qrcode');
const { ethers } = require('ethers');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Get your local IP address
const os = require('os');
const networkInterfaces = os.networkInterfaces();
let localIP = 'localhost';

for (const interfaceName in networkInterfaces) {
    const addresses = networkInterfaces[interfaceName];
    for (const address of addresses) {
        if (address.family === 'IPv4' && !address.internal) {
            localIP = address.address;
            break;
        }
    }
}

const BLOCKCHAIN_URL = `http://${localIP}:8545`;
const SERVER_PORT = 3001;

app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

app.get('/network-info', async (req, res) => {
    try {
        const qrData = JSON.stringify({
            rpcUrl: BLOCKCHAIN_URL,
            chainId: 31337,
            networkName: 'Local Hardhat'
        });
        
        const qrCode = await QRCode.toDataURL(qrData);
        
        res.json({
            rpcUrl: BLOCKCHAIN_URL,
            chainId: 31337,
            networkName: 'Local Hardhat',
            qrCode,
            serverUrl: `http://${localIP}:${SERVER_PORT}`
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.listen(SERVER_PORT, '0.0.0.0', () => {
    console.log(`🚀 Web3 Interface running at http://${localIP}:${SERVER_PORT}`);
    console.log(`📱 Access from phone: http://${localIP}:${SERVER_PORT}`);
    console.log(`⛓️  Blockchain RPC: ${BLOCKCHAIN_URL}`);
});
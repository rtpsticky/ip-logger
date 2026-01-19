const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
    let ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
    // If multiple IPs (proxy chain), take the first one
    if (ip && ip.includes(',')) {
        ip = ip.split(',')[0].trim();
    }
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] Request received from IP: ${ip}`);
    res.json({ ip: ip });
});

const os = require('os');

app.listen(port, () => {
    const networks = os.networkInterfaces();
    let localIp = 'localhost';
    for (const name of Object.keys(networks)) {
        for (const net of networks[name]) {
            if (net.family === 'IPv4' && !net.internal) {
                localIp = net.address;
                break;
            }
        }
    }
    console.log(`Server is running at http://localhost:${port}`);
    console.log(`On your network: http://${localIp}:${port}`);
    console.log(`Waiting for requests... (Open browser to see access logs)`);
});

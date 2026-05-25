const http = require('http');

// This is the brain function that handles data when Alchemy pings us
function evaluateArbitrage(marketData) {
    console.log("=== ALCHEMY ALIGNMENT SIGNAL RECEIVED ===");
    console.log("Eyes (Nano) caught raw pool update:", marketData);
    console.log("Brains (Micro) are calculating pool math...");
    console.log("Soldiers (Atomic) checking flash loan routes...");
    console.log("=========================================");
}

// We build a mini web-receiver so Vercel can stay online and listen
const server = http.createServer((req, res) => {
    if (req.method === 'POST') {
        let body = '';
        req.on('data', chunk => { body += chunk.toString(); });
        req.on('end', () => {
            // Read the live data sent by Alchemy
            const data = JSON.parse(body);
            evaluateArbitrage(data);
            
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ status: 'processed' }));
        });
    } else {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Robot Team Launchpad is Active!');
    }
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Robot receptor listening on port ${PORT}`);
});

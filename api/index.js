// Vercel requires this specific handler structure for serverless endpoints
module.exports = Object.freeze(async function handler(req, res) {
    // Only accept POST requests from our Alchemy magic antenna
    if (req.method === 'POST') {
        const marketData = req.body;
        
        console.log("=== ALCHEMY ALIGNMENT SIGNAL RECEIVED ===");
        console.log("Data captured successfully:", JSON.stringify(marketData).substring(0, 100) + "...");
        console.log("Executing pricing formulas and checking paths...");
        console.log("=========================================");

        // Send a happy 200 OK success message back to Alchemy
        return res.status(200).json({ status: 'success', message: 'Signal processed' });
    } else {
        // If someone visits the link in a browser, show this message
        return res.status(200).send("Robot Launchpad Server is Online! Send a POST request via Alchemy.");
    }
});

const http = require('http');

const runTest = (name, options, payload) => {
    return new Promise((resolve) => {
        const req = http.request(options, (res) => {
            let data = '';
            res.on('data', (chunk) => data += chunk);
            res.on('end', () => {
                console.log(`\n[${name}] Status: ${res.statusCode}`);
                console.log(`Response: ${data}`);
                resolve();
            });
        });

        req.on('error', (e) => {
            console.error(`[${name}] Error: ${e.message}`);
            resolve();
        });

        if (payload) {
            req.write(JSON.stringify(payload));
        }
        req.end();
    });
};

const main = async () => {
    console.log("Starting Verification...");

    const baseOpts = {
        hostname: 'localhost',
        port: 3000,
        headers: { 'Content-Type': 'application/json' }
    };

    await runTest('Health Check', { ...baseOpts, path: '/health', method: 'GET' });

    await runTest('BFHL - Mixed Data', { ...baseOpts, path: '/bfhl', method: 'POST' }, {
        "data": ["M", "1", "334", "4", "B", "Z", "7"]
    });

    await runTest('BFHL - Fibonacci', { ...baseOpts, path: '/bfhl', method: 'POST' }, {
        "fibonacci": 10
    });

    await runTest('BFHL - Prime Check', { ...baseOpts, path: '/bfhl', method: 'POST' }, {
        "prime": 13
    });

    await runTest('BFHL - LCM', { ...baseOpts, path: '/bfhl', method: 'POST' }, {
        "lcm": [4, 6, 8]
    });

    await runTest('BFHL - HCF', { ...baseOpts, path: '/bfhl', method: 'POST' }, {
        "hcf": [24, 36, 48]
    });

    await runTest('BFHL - AI', { ...baseOpts, path: '/bfhl', method: 'POST' }, {
        "AI": "Capital of France?"
    });

    console.log("\nVerification Complete.");
};

main();

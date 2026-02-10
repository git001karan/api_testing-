const isPrime = (num) => {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
};

const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);

const lcm = (a, b) => (a * b) / gcd(a, b);

exports.processData = async (req, res, next) => {
    try {
        const { fibonacci, prime, lcm: lcmKey, hcf, data } = req.body;

        if (fibonacci !== undefined) {
            const n = parseInt(fibonacci);
            if (isNaN(n)) return res.status(400).json({ is_success: false, message: "Invalid fibonacci input" });

            let seq = [0, 1];
            if (n <= 0) seq = [];
            else if (n === 1) seq = [0];
            else {
                while (seq.length < n) {
                    seq.push(seq[seq.length - 1] + seq[seq.length - 2]);
                }
            }
            return res.status(200).json({ is_success: true, operation: "fibonacci", result: seq });
        }

        if (prime !== undefined) {
            const n = parseInt(prime);
            if (isNaN(n)) return res.status(400).json({ is_success: false, message: "Invalid prime input" });
            const result = isPrime(n);
            return res.status(200).json({ is_success: true, operation: "prime_check", result });
        }

        if (lcmKey !== undefined) {
            if (!Array.isArray(lcmKey) || lcmKey.length < 2)
                return res.status(400).json({ is_success: false, message: "LCM requires array of at least 2 numbers" });

            let result = lcmKey[0];
            for (let i = 1; i < lcmKey.length; i++) {
                result = lcm(result, lcmKey[i]);
            }
            return res.status(200).json({ is_success: true, operation: "lcm", result });
        }

        if (hcf !== undefined) {
            if (!Array.isArray(hcf) || hcf.length < 2)
                return res.status(400).json({ is_success: false, message: "HCF requires array of at least 2 numbers" });

            let result = hcf[0];
            for (let i = 1; i < hcf.length; i++) {
                result = gcd(result, hcf[i]);
            }
            return res.status(200).json({ is_success: true, operation: "hcf", result });
        }

        if (req.body.AI !== undefined || req.body.ai !== undefined) {
            const prompt = req.body.AI || req.body.ai;
            if (typeof prompt !== 'string' || prompt.trim() === '') {
                return res.status(400).json({ is_success: false, message: "Invalid prompt" });
            }

            try {
                const aiService = require('../services/aiService');
                const aiResult = await aiService.getAIResponse(prompt);
                return res.status(200).json({ is_success: true, operation: "AI", result: aiResult });
            } catch (aiError) {
                return res.status(503).json({ is_success: false, message: "Service unavailable", error: aiError.message });
            }
        }

        if (data) {
            if (!Array.isArray(data)) {
                return res.status(400).json({
                    is_success: false,
                    message: "Invalid input"
                });
            }

            const numbers = [];
            const alphabets = [];
            let highest_alphabet = [];
            let is_prime_found = false;

            data.forEach(item => {
                if (!isNaN(item)) {
                    numbers.push(item);
                    if (isPrime(parseInt(item))) {
                        is_prime_found = true;
                    }
                } else if (typeof item === 'string' && item.length === 1 && /^[a-zA-Z]$/.test(item)) {
                    alphabets.push(item);
                }
            });

            if (alphabets.length > 0) {
                const sorted = [...alphabets].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' }));
                highest_alphabet.push(sorted[sorted.length - 1]);
            }

            return res.status(200).json({
                is_success: true,
                user_id: "karan_17091999",
                email: "karan@gmail.com",
                roll_number: "22BCS15682",
                numbers: numbers,
                alphabets: alphabets,
                highest_alphabet: highest_alphabet,
                is_prime_found: is_prime_found
            });
        }

        return res.status(400).json({ is_success: false, message: "Invalid operation key" });

    } catch (error) {
        next(error);
    }
};

exports.getOperationCode = (req, res) => {
    res.status(200).json({
        operation_code: 1
    });
};

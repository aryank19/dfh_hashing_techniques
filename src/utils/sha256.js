/*
 * SHA-256 - Secure Hash Algorithm 256
 * Simple explanation: SHA-256 takes any text and produces a 256-bit (64 hex character) fingerprint.
 * This is the strongest algorithm in our project. Used in Bitcoin, SSL, and digital signatures.
 * Based on FIPS 180-2 (published by NIST)
 */

const rotr = (n, x) => (x >>> n) | (x << (32 - n));
const shr = (n, x) => x >>> n;

const Sigma0 = (x) => rotr(2, x) ^ rotr(13, x) ^ rotr(22, x);
const Sigma1 = (x) => rotr(6, x) ^ rotr(11, x) ^ rotr(25, x);
const sigma0 = (x) => rotr(7, x) ^ rotr(18, x) ^ shr(3, x);
const sigma1 = (x) => rotr(17, x) ^ rotr(19, x) ^ shr(10, x);
const Ch = (x, y, z) => (x & y) ^ (~x & z);
const Maj = (x, y, z) => (x & y) ^ (x & z) ^ (y & z);

const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2
];

const wordToHex = (word) => (word >>> 0).toString(16).padStart(8, '0');
const toHex = (num) => (num >>> 0).toString(16).padStart(8, '0').toUpperCase();

const strToWords = (str) => {
    let bin = [];
    let mask = (1 << 8) - 1;
    for (let i = 0; i < str.length * 8; i += 8) {
        bin[i >> 5] |= (str.charCodeAt(i / 8) & mask) << (24 - (i % 32));
    }
    return bin;
};

export const calculateSHA256 = (message) => {
    let x = strToWords(message);
    let len = message.length * 8;

    x[len >> 5] |= 0x80 << (24 - (len % 32));
    x[(((len + 64) >> 9) << 4) + 15] = len;

    let H = [
        0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
        0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19
    ];

    const steps = [];

    // Step 1: Input
    steps.push({
        stage: 'Step 1: Read the Input',
        description: 'Same as MD5 and SHA-1 — convert your text to binary. SHA-256 also uses Big-Endian byte order like SHA-1.',
        detail: `Your input "${message}" has ${message.length} character(s) = ${len} bits`,
        buffers: null,
        type: 'info',
        ascii: Array.from(message).map(c => ({
            char: c,
            code: c.charCodeAt(0),
            binary: c.charCodeAt(0).toString(2).padStart(8, '0')
        }))
    });

    // Step 2: Padding
    steps.push({
        stage: 'Step 2: Padding the Message',
        description: 'Same padding as MD5 and SHA-1 — fill up to complete 512-bit blocks. The padding method is identical across all three algorithms.',
        detail: `Padded to ${x.length * 32} bits = ${(x.length * 32) / 512} block(s)`,
        buffers: null,
        type: 'padding',
        paddingSteps: [
            `Original message = ${len} bits`,
            'Add a "1" bit after the message',
            'Fill with zeros until 448 bits',
            `Append 64-bit length (${len})`,
            `Result: ${x.length * 32} bits = ${(x.length * 32) / 512} block(s)`
        ]
    });

    // Step 3: Init
    steps.push({
        stage: 'Step 3: Set Up 8 Variables (A–H)',
        description: 'SHA-256 uses EIGHT 32-bit buffers (MD5 has 4, SHA-1 has 5). More buffers = longer hash = much harder to crack. These values come from the square roots of the first 8 prime numbers (2, 3, 5, 7, 11, 13, 17, 19).',
        detail: 'SHA-256 also uses 64 round constants K[0–63] derived from cube roots of primes. These are mathematical constants — not random!',
        buffers: { A: H[0], B: H[1], C: H[2], D: H[3], E: H[4], F: H[5], G: H[6], H: H[7] },
        type: 'init',
        initValues: [
            { name: 'H0', hex: toHex(H[0]), purpose: 'From √2' },
            { name: 'H1', hex: toHex(H[1]), purpose: 'From √3' },
            { name: 'H2', hex: toHex(H[2]), purpose: 'From √5' },
            { name: 'H3', hex: toHex(H[3]), purpose: 'From √7' },
            { name: 'H4', hex: toHex(H[4]), purpose: 'From √11' },
            { name: 'H5', hex: toHex(H[5]), purpose: 'From √13' },
            { name: 'H6', hex: toHex(H[6]), purpose: 'From √17' },
            { name: 'H7', hex: toHex(H[7]), purpose: 'From √19' }
        ]
    });

    const W = new Array(64);

    for (let i = 0; i < x.length; i += 16) {
        let a = H[0], b = H[1], c = H[2], d = H[3];
        let e = H[4], f = H[5], g = H[6], h = H[7];

        steps.push({
            stage: `Step 4: Process Block ${i / 16 + 1}`,
            description: 'Each block goes through 64 rounds. The 16 message words are expanded to 64 using special "sigma" functions. SHA-256 is the most complex — it uses 6 different functions (Ch, Maj, Σ₀, Σ₁, σ₀, σ₁).',
            detail: `Block ${i / 16 + 1}: 64 rounds in 4 phases of 16`,
            buffers: { A: a, B: b, C: c, D: d, E: e, F: f, G: g, H: h },
            type: 'block-start',
            roundInfo: [
                { round: 'Message Expansion', func: 'W[t] = σ₁(W[t-2]) + W[t-7] + σ₀(W[t-15]) + W[t-16]', ops: '16 → 64 words' },
                { round: 'Compression Step 1', func: 'T1 = h + Σ₁(e) + Ch(e,f,g) + K[t] + W[t]', ops: 'Uses Choose function' },
                { round: 'Compression Step 2', func: 'T2 = Σ₀(a) + Maj(a,b,c)', ops: 'Uses Majority function' },
                { round: 'Buffer Update', func: 'Shift all buffers down, insert T1+T2 at top', ops: 'Like a conveyor belt' }
            ]
        });

        for (let t = 0; t < 64; t++) {
            if (t < 16) W[t] = x[i + t] || 0;
            else W[t] = (sigma1(W[t - 2]) + W[t - 7] + sigma0(W[t - 15]) + W[t - 16]) | 0;

            let T1 = (h + Sigma1(e) + Ch(e, f, g) + K[t] + W[t]) | 0;
            let T2 = (Sigma0(a) + Maj(a, b, c)) | 0;

            h = g; g = f; f = e;
            e = (d + T1) | 0;
            d = c; c = b; b = a;
            a = (T1 + T2) | 0;

            if ((t + 1) % 16 === 0) {
                const phase = (t + 1) / 16;
                const phaseDescs = [
                    '',
                    'Phase 1 uses the original 16 message words directly. Ch (Choose) picks bits from f where e=1, and from g where e=0. Maj (Majority) outputs whatever 2 out of 3 agree on.',
                    'Phase 2 starts using expanded message words. The sigma functions rotate and XOR bits to create avalanche effect — tiny input changes cause huge output changes.',
                    'Phase 3 continues the mixing. By now, every bit of the output depends on every bit of the input. The hash is becoming unpredictable.',
                    'Phase 4 is the final scramble. After 64 rounds with 8 buffers and 6 functions, the data is thoroughly mixed. SHA-256 is currently unbroken!'
                ];

                steps.push({
                    stage: `Phase ${phase} Done ✓ (Rounds ${t - 14}–${t + 1})`,
                    description: phaseDescs[phase],
                    detail: 'T1 = h + Σ₁(e) + Ch(e,f,g) + K[t] + W[t], T2 = Σ₀(a) + Maj(a,b,c)',
                    buffers: { A: a, B: b, C: c, D: d, E: e, F: f, G: g, H: h },
                    type: 'round', roundNum: phase,
                    funcName: 'Ch + Maj',
                    funcFormula: 'Ch = (e AND f) XOR (NOT e AND g) | Maj = majority(a,b,c)',
                    formula: 'T1 = h + Σ₁(e) + Ch(e,f,g) + K[t] + W[t]'
                });
            }
        }

        H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0;
        H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
        H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0;
        H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;

        steps.push({
            stage: 'Step 5: Add Results Back',
            description: 'After 64 rounds, add results to the running hash. Same chaining idea as MD5 and SHA-1.',
            detail: 'H0+=a, H1+=b, ... H7+=h (all mod 2³²)',
            buffers: { A: H[0], B: H[1], C: H[2], D: H[3], E: H[4], F: H[5], G: H[6], H: H[7] },
            type: 'add'
        });
    }

    const hash = H.map(wordToHex).join('');

    steps.push({
        stage: 'Step 6: Final Hash ✅',
        description: `Done! Concatenate all 8 buffers to get the 256-bit hash (64 hex chars). SHA-256 is currently the gold standard — used in Bitcoin mining, SSL certificates, digital signatures, and password storage. It has NO known vulnerabilities.`,
        detail: `SHA-256("${message}") = ${hash}`,
        buffers: { A: H[0], B: H[1], C: H[2], D: H[3], E: H[4], F: H[5], G: H[6], H: H[7] },
        type: 'final', hash
    });

    return { hash, steps };
};

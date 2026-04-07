/*
 * SHA-1 - Secure Hash Algorithm 1
 * Simple explanation: SHA-1 takes any text and produces a 160-bit (40 hex character) fingerprint.
 * Based on FIPS 180-1 (published by NIST)
 */

const rol = (num, cnt) => (num << cnt) | (num >>> (32 - cnt));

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

export const calculateSHA1 = (message) => {
    let x = strToWords(message);
    let len = message.length * 8;

    x[len >> 5] |= 0x80 << (24 - (len % 32));
    x[(((len + 64) >> 9) << 4) + 15] = len;

    let w = new Array(80);
    let a = 1732584193;
    let b = -271733879;
    let c = -1732584194;
    let d = 271733878;
    let e = -1009589776;

    const steps = [];

    // Step 1: Input
    steps.push({
        stage: 'Step 1: Read the Input',
        description: 'Just like MD5, we first convert your text into binary. But SHA-1 uses "Big-Endian" byte order (most important byte first) — like writing a number starting from the leftmost digit.',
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
        description: 'Same idea as MD5 — we pad the message to make complete 512-bit blocks. Add a "1" bit, then zeros, then the original message length. The only difference is SHA-1 stores the length in Big-Endian order.',
        detail: `Padded to ${x.length * 32} bits = ${(x.length * 32) / 512} block(s) of 512 bits`,
        buffers: null,
        type: 'padding',
        paddingSteps: [
            `Original message = ${len} bits`,
            'Add a "1" bit after the message',
            'Fill with "0" bits until we reach 448 bits',
            `Add the message length (${len}) as a 64-bit number`,
            `Result: ${x.length * 32} bits = ${(x.length * 32) / 512} complete block(s)`
        ]
    });

    // Step 3: Init
    steps.push({
        stage: 'Step 3: Set Up 5 Variables (A, B, C, D, E)',
        description: 'SHA-1 uses FIVE 32-bit buffers (MD5 uses only 4). Having an extra buffer means a longer hash output — 160 bits (40 hex chars) instead of MD5\'s 128 bits (32 hex chars). More bits = harder to crack!',
        detail: 'These starting values are constants from the FIPS 180-1 standard.',
        buffers: { A: a, B: b, C: c, D: d, E: e },
        type: 'init',
        initValues: [
            { name: 'H0', hex: toHex(a), purpose: 'Buffer 1 = 67452301' },
            { name: 'H1', hex: toHex(b), purpose: 'Buffer 2 = EFCDAB89' },
            { name: 'H2', hex: toHex(c), purpose: 'Buffer 3 = 98BADCFE' },
            { name: 'H3', hex: toHex(d), purpose: 'Buffer 4 = 10325476' },
            { name: 'H4', hex: toHex(e), purpose: 'Buffer 5 = C3D2E1F0' }
        ]
    });

    for (let i = 0; i < x.length; i += 16) {
        let olda = a, oldb = b, oldc = c, oldd = d, olde = e;

        steps.push({
            stage: `Step 4: Process Block ${i / 16 + 1}`,
            description: 'SHA-1 does 80 rounds (more than MD5\'s 64). The 16 original message words are expanded to 80 words using XOR and rotation. The rounds are split into 4 phases of 20 rounds each, using different functions.',
            detail: `Block ${i / 16 + 1}: 80 rounds in 4 phases of 20`,
            buffers: { A: a, B: b, C: c, D: d, E: e },
            type: 'block-start',
            roundInfo: [
                { round: '1–20', func: 'Ch(B,C,D) = (B AND C) OR (NOT B AND D)', ops: '20 rounds', shifts: 'K = 5A827999' },
                { round: '21–40', func: 'Parity(B,C,D) = B XOR C XOR D', ops: '20 rounds', shifts: 'K = 6ED9EBA1' },
                { round: '41–60', func: 'Maj(B,C,D) = majority vote of B, C, D', ops: '20 rounds', shifts: 'K = 8F1BBCDC' },
                { round: '61–80', func: 'Parity(B,C,D) = B XOR C XOR D', ops: '20 rounds', shifts: 'K = CA62C1D6' }
            ]
        });

        for (let j = 0; j < 80; j++) {
            if (j < 16) w[j] = x[i + j];
            else w[j] = rol(w[j - 3] ^ w[j - 8] ^ w[j - 14] ^ w[j - 16], 1);

            let t = (rol(a, 5) + e + w[j]) | 0;
            let f, k, funcName, funcFormula;

            if (j < 20) {
                f = (b & c) | (~b & d); k = 0x5a827999;
                funcName = 'Ch (Choose)'; funcFormula = '(B AND C) OR (NOT B AND D)';
            } else if (j < 40) {
                f = b ^ c ^ d; k = 0x6ed9eba1;
                funcName = 'Parity'; funcFormula = 'B XOR C XOR D';
            } else if (j < 60) {
                f = (b & c) | (b & d) | (c & d); k = 0x8f1bbcdc;
                funcName = 'Maj (Majority)'; funcFormula = 'majority vote of B, C, D';
            } else {
                f = b ^ c ^ d; k = 0xca62c1d6;
                funcName = 'Parity'; funcFormula = 'B XOR C XOR D';
            }

            t = (t + f + k) | 0;
            e = d; d = c; c = rol(b, 30); b = a; a = t;

            if ((j + 1) % 20 === 0) {
                const phaseNum = (j + 1) / 20;
                const phaseNames = ['', 'Phase 1 Done ✓ (Choose)', 'Phase 2 Done ✓ (Parity)', 'Phase 3 Done ✓ (Majority)', 'Phase 4 Done ✓ (Parity)'];
                const phaseDescs = [
                    '',
                    'Phase 1 uses "Choose" — for each bit, if B=1 pick C, if B=0 pick D. Same idea as MD5\'s F function.',
                    'Phase 2 uses "Parity" — XOR of all three. This gives maximum mixing. If any one input bit flips, the output flips too.',
                    'Phase 3 uses "Majority" — the output bit is whatever 2 out of 3 inputs agree on. Like a voting system!',
                    'Phase 4 uses "Parity" again — one more round of strong XOR mixing for the final scramble.'
                ];

                steps.push({
                    stage: phaseNames[phaseNum],
                    description: phaseDescs[phaseNum],
                    detail: `Each round: TEMP = LeftRotate(A,5) + f(B,C,D) + E + W[t] + K`,
                    buffers: { A: a, B: b, C: c, D: d, E: e },
                    type: 'round', roundNum: phaseNum,
                    funcName, funcFormula,
                    formula: 'TEMP = ROTL(A, 5) + f(B,C,D) + E + W[t] + K'
                });
            }
        }

        a = (a + olda) | 0; b = (b + oldb) | 0; c = (c + oldc) | 0;
        d = (d + oldd) | 0; e = (e + olde) | 0;

        steps.push({
            stage: 'Step 5: Add Results Back',
            description: 'After all 80 rounds, add the results back to the original values (same idea as MD5). This links each block to the previous one like a chain.',
            detail: 'H0+=A, H1+=B, H2+=C, H3+=D, H4+=E (all mod 2³²)',
            buffers: { A: a, B: b, C: c, D: d, E: e },
            type: 'add'
        });
    }

    const hash = wordToHex(a) + wordToHex(b) + wordToHex(c) + wordToHex(d) + wordToHex(e);

    steps.push({
        stage: 'Step 6: Final Hash ✅',
        description: `Done! Join H0+H1+H2+H3+H4 to get the 160-bit hash (40 hex chars). SHA-1 is stronger than MD5 but is now also considered broken for security. For real security, use SHA-256.`,
        detail: `SHA-1("${message}") = ${hash}`,
        buffers: { A: a, B: b, C: c, D: d, E: e },
        type: 'final', hash
    });

    return { hash, steps };
};

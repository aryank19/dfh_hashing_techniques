/*
 * MD5 - Message Digest Algorithm 5
 * Simple explanation: MD5 takes any text and produces a unique 128-bit (32 hex character) fingerprint.
 * Based on RFC 1321
 */

const rol = (num, cnt) => (num << cnt) | (num >>> (32 - cnt));

const cmn = (q, a, b, x, s, t) => {
    return (rol((a + q + x + t) | 0, s) + b) | 0;
};
const ff = (a, b, c, d, x, s, t) => cmn((b & c) | (~b & d), a, b, x, s, t);
const gg = (a, b, c, d, x, s, t) => cmn((b & d) | (c & ~d), a, b, x, s, t);
const hh = (a, b, c, d, x, s, t) => cmn(b ^ c ^ d, a, b, x, s, t);
const ii = (a, b, c, d, x, s, t) => cmn(c ^ (b | ~d), a, b, x, s, t);

const strToWords = (str) => {
    let bin = [];
    let mask = (1 << 8) - 1;
    for (let i = 0; i < str.length * 8; i += 8) {
        bin[i >> 5] |= (str.charCodeAt(i / 8) & mask) << (i % 32);
    }
    return bin;
};

const wordToHex = (word) => {
    let hex = '';
    for (let i = 0; i < 4; i++) {
        hex += ((word >> (i * 8)) & 0xf).toString(16) + ((word >> (i * 8 + 4)) & 0xf).toString(16);
    }
    return hex;
};

const toHex = (num) => (num >>> 0).toString(16).padStart(8, '0').toUpperCase();

export const calculateMD5 = (message) => {
    let x = strToWords(message);
    let len = message.length * 8;

    x[len >> 5] |= 0x80 << (len % 32);
    x[(((len + 64) >>> 9) << 4) + 14] = len;

    let a = 1732584193;
    let b = -271733879;
    let c = -1732584194;
    let d = 271733878;

    const steps = [];

    // Step 1: Input
    steps.push({
        stage: 'Step 1: Read the Input',
        description: 'First, we take your text and convert each character into its binary (0s and 1s) form using ASCII codes. Computers only understand binary, so this is the first thing any hashing algorithm does.',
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
        description: 'MD5 works on blocks of 512 bits. If your message is shorter, we need to "pad" it (add extra bits) to fill up a complete block. Think of it like filling empty seats in a classroom to make a full batch.',
        detail: `We padded ${len} bits → ${x.length * 32} bits (${(x.length * 32) / 512} block of 512 bits)`,
        buffers: null,
        type: 'padding',
        paddingSteps: [
            `Original message = ${len} bits`,
            'Add a "1" bit right after the message',
            'Fill remaining space with "0" bits until we have 448 bits',
            `Add the original message length (${len}) as a 64-bit number at the end`,
            `Now we have exactly ${x.length * 32} bits = complete 512-bit block(s)`
        ]
    });

    // Step 3: Init
    steps.push({
        stage: 'Step 3: Set Up 4 Variables (A, B, C, D)',
        description: 'We create 4 special variables called "buffers". Each one holds a 32-bit number. These are like 4 containers that will be mixed and changed during the hashing process. They start with fixed values defined by the MD5 standard.',
        detail: 'These starting values are the same every time — they are constants from the RFC 1321 specification.',
        buffers: { A: a, B: b, C: c, D: d },
        type: 'init',
        initValues: [
            { name: 'A', hex: toHex(a), purpose: 'Buffer 1 (starting value)' },
            { name: 'B', hex: toHex(b), purpose: 'Buffer 2 (starting value)' },
            { name: 'C', hex: toHex(c), purpose: 'Buffer 3 (starting value)' },
            { name: 'D', hex: toHex(d), purpose: 'Buffer 4 (starting value)' }
        ]
    });

    for (let blockNum = 0; blockNum < x.length; blockNum += 16) {
        let olda = a, oldb = b, oldc = c, oldd = d;

        steps.push({
            stage: `Step 4: Process Block ${blockNum / 16 + 1}`,
            description: 'Now the real work begins! Each 512-bit block goes through 4 rounds of 16 operations each (64 operations total). In each round, a different mixing function (F, G, H, I) is used to scramble the buffers with parts of the message.',
            detail: `Block ${blockNum / 16 + 1} of ${x.length / 16} — 4 Rounds × 16 operations = 64 total`,
            buffers: { A: a, B: b, C: c, D: d },
            type: 'block-start',
            roundInfo: [
                { round: 1, func: 'F(B,C,D) = (B AND C) OR (NOT B AND D)', ops: '16 operations', shifts: '7, 12, 17, 22' },
                { round: 2, func: 'G(B,C,D) = (B AND D) OR (C AND NOT D)', ops: '16 operations', shifts: '5, 9, 14, 20' },
                { round: 3, func: 'H(B,C,D) = B XOR C XOR D', ops: '16 operations', shifts: '4, 11, 16, 23' },
                { round: 4, func: 'I(B,C,D) = C XOR (B OR NOT D)', ops: '16 operations', shifts: '6, 10, 15, 21' }
            ]
        });

        // Round 1
        a = ff(a, b, c, d, x[blockNum + 0], 7, -680876936); d = ff(d, a, b, c, x[blockNum + 1], 12, -389564586);
        c = ff(c, d, a, b, x[blockNum + 2], 17, 606105819); b = ff(b, c, d, a, x[blockNum + 3], 22, -1044525330);
        a = ff(a, b, c, d, x[blockNum + 4], 7, -176418897); d = ff(d, a, b, c, x[blockNum + 5], 12, 1200080426);
        c = ff(c, d, a, b, x[blockNum + 6], 17, -1473231341); b = ff(b, c, d, a, x[blockNum + 7], 22, -45705983);
        a = ff(a, b, c, d, x[blockNum + 8], 7, 1770035416); d = ff(d, a, b, c, x[blockNum + 9], 12, -1958414417);
        c = ff(c, d, a, b, x[blockNum + 10], 17, -42063); b = ff(b, c, d, a, x[blockNum + 11], 22, -1990404162);
        a = ff(a, b, c, d, x[blockNum + 12], 7, 1804603682); d = ff(d, a, b, c, x[blockNum + 13], 12, -40341101);
        c = ff(c, d, a, b, x[blockNum + 14], 17, -1502002290); b = ff(b, c, d, a, x[blockNum + 15], 22, 1236535329);

        steps.push({
            stage: 'Round 1 Done ✓ (Function F)',
            description: 'Round 1 uses the F function. Think of F as a "selector" — for each bit position, it picks the bit from C if B is 1, or from D if B is 0. Like choosing between two options based on a switch.',
            detail: 'Formula: new A = B + LeftRotate(A + F(B,C,D) + MessageWord + Constant, shift)',
            buffers: { A: a, B: b, C: c, D: d },
            type: 'round', roundNum: 1,
            formula: 'A = B + ROTL(A + F(B,C,D) + M[k] + T[i], s)',
            funcName: 'F(B,C,D)', funcFormula: '(B AND C) OR (NOT B AND D)'
        });

        // Round 2
        a = gg(a, b, c, d, x[blockNum + 1], 5, -165796510); d = gg(d, a, b, c, x[blockNum + 6], 9, -1069501632);
        c = gg(c, d, a, b, x[blockNum + 11], 14, 643717713); b = gg(b, c, d, a, x[blockNum + 0], 20, -373897302);
        a = gg(a, b, c, d, x[blockNum + 5], 5, -701558691); d = gg(d, a, b, c, x[blockNum + 10], 9, 38016083);
        c = gg(c, d, a, b, x[blockNum + 15], 14, -660478335); b = gg(b, c, d, a, x[blockNum + 4], 20, -405537848);
        a = gg(a, b, c, d, x[blockNum + 9], 5, 568446438); d = gg(d, a, b, c, x[blockNum + 14], 9, -1019803690);
        c = gg(c, d, a, b, x[blockNum + 3], 14, -187363961); b = gg(b, c, d, a, x[blockNum + 8], 20, 1163531501);
        a = gg(a, b, c, d, x[blockNum + 13], 5, -1444681467); d = gg(d, a, b, c, x[blockNum + 2], 9, -51403784);
        c = gg(c, d, a, b, x[blockNum + 7], 14, 1735328473); b = gg(b, c, d, a, x[blockNum + 12], 20, -1926607734);

        steps.push({
            stage: 'Round 2 Done ✓ (Function G)',
            description: 'Round 2 uses the G function. G is similar to F but uses D as the selector instead of B. The message words are also read in a different order to increase mixing.',
            detail: 'Formula: A = B + ROTL(A + G(B,C,D) + M[k] + T[i], s)',
            buffers: { A: a, B: b, C: c, D: d },
            type: 'round', roundNum: 2,
            formula: 'A = B + ROTL(A + G(B,C,D) + M[k] + T[i], s)',
            funcName: 'G(B,C,D)', funcFormula: '(B AND D) OR (C AND NOT D)'
        });

        // Round 3
        a = hh(a, b, c, d, x[blockNum + 5], 4, -378558); d = hh(d, a, b, c, x[blockNum + 8], 11, -2022574463);
        c = hh(c, d, a, b, x[blockNum + 11], 16, 1839030562); b = hh(b, c, d, a, x[blockNum + 14], 23, -35309556);
        a = hh(a, b, c, d, x[blockNum + 1], 4, -1530992060); d = hh(d, a, b, c, x[blockNum + 4], 11, 1272893353);
        c = hh(c, d, a, b, x[blockNum + 7], 16, -155497632); b = hh(b, c, d, a, x[blockNum + 10], 23, -1094730640);
        a = hh(a, b, c, d, x[blockNum + 13], 4, 681279174); d = hh(d, a, b, c, x[blockNum + 0], 11, -358537222);
        c = hh(c, d, a, b, x[blockNum + 3], 16, -722521979); b = hh(b, c, d, a, x[blockNum + 6], 23, 76029189);
        a = hh(a, b, c, d, x[blockNum + 9], 4, -640364487); d = hh(d, a, b, c, x[blockNum + 12], 11, -421815835);
        c = hh(c, d, a, b, x[blockNum + 15], 16, 530742520); b = hh(b, c, d, a, x[blockNum + 2], 23, -995338651);

        steps.push({
            stage: 'Round 3 Done ✓ (Function H)',
            description: 'Round 3 uses H = XOR of all three values. XOR is the strongest mixing operation — if you change even 1 bit in the input, about half the output bits will change. This is called the "avalanche effect".',
            detail: 'Formula: A = B + ROTL(A + H(B,C,D) + M[k] + T[i], s)',
            buffers: { A: a, B: b, C: c, D: d },
            type: 'round', roundNum: 3,
            formula: 'A = B + ROTL(A + H(B,C,D) + M[k] + T[i], s)',
            funcName: 'H(B,C,D)', funcFormula: 'B XOR C XOR D'
        });

        // Round 4
        a = ii(a, b, c, d, x[blockNum + 0], 6, -198630844); d = ii(d, a, b, c, x[blockNum + 7], 10, 1126891415);
        c = ii(c, d, a, b, x[blockNum + 14], 15, -1416354905); b = ii(b, c, d, a, x[blockNum + 5], 21, -57434055);
        a = ii(a, b, c, d, x[blockNum + 12], 6, 1700485571); d = ii(d, a, b, c, x[blockNum + 3], 10, -1894986606);
        c = ii(c, d, a, b, x[blockNum + 10], 15, -1051523); b = ii(b, c, d, a, x[blockNum + 1], 21, -2054922799);
        a = ii(a, b, c, d, x[blockNum + 8], 6, 1873313359); d = ii(d, a, b, c, x[blockNum + 15], 10, -30611744);
        c = ii(c, d, a, b, x[blockNum + 6], 15, -1560198380); b = ii(b, c, d, a, x[blockNum + 13], 21, 1309151649);
        a = ii(a, b, c, d, x[blockNum + 4], 6, -145523070); d = ii(d, a, b, c, x[blockNum + 11], 10, -1120210379);
        c = ii(c, d, a, b, x[blockNum + 2], 15, 718787259); b = ii(b, c, d, a, x[blockNum + 9], 21, -343485551);

        steps.push({
            stage: 'Round 4 Done ✓ (Function I)',
            description: 'Round 4 uses the I function for final mixing. After 64 total operations, the buffers are thoroughly scrambled. Even a tiny change in input would produce a completely different result at this point.',
            detail: 'Formula: A = B + ROTL(A + I(B,C,D) + M[k] + T[i], s)',
            buffers: { A: a, B: b, C: c, D: d },
            type: 'round', roundNum: 4,
            formula: 'A = B + ROTL(A + I(B,C,D) + M[k] + T[i], s)',
            funcName: 'I(B,C,D)', funcFormula: 'C XOR (B OR NOT D)'
        });

        a = (a + olda) | 0;
        b = (b + oldb) | 0;
        c = (c + oldc) | 0;
        d = (d + oldd) | 0;

        steps.push({
            stage: 'Step 5: Add Results Back',
            description: 'After all 4 rounds, we add the results back to the original buffer values. This "chaining" step makes sure each block depends on all previous blocks. If there are more blocks, we repeat Steps 4-5.',
            detail: 'A = A + old_A, B = B + old_B, C = C + old_C, D = D + old_D (all mod 2³²)',
            buffers: { A: a, B: b, C: c, D: d },
            type: 'add'
        });
    }

    const hash = wordToHex(a) + wordToHex(b) + wordToHex(c) + wordToHex(d);

    steps.push({
        stage: 'Step 6: Final Hash ✅',
        description: `Done! We join A + B + C + D together to get the final 128-bit hash. No matter how long your input was, the hash is always exactly 32 hex characters long. This is a one-way function — you cannot reverse it to get the original message.`,
        detail: `MD5("${message}") = ${hash}`,
        buffers: { A: a, B: b, C: c, D: d },
        type: 'final',
        hash
    });

    return { hash, steps };
};

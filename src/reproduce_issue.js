import { calculateMD5 } from './utils/md5.js';
import { calculateSHA1 } from './utils/sha1.js';
import { calculateSHA256 } from './utils/sha256.js';

const input = "test";

console.log("Input:", input);

// Test MD5
const md5Res = calculateMD5(input);
console.log("MD5 Hash:", md5Res.hash);

// Test SHA1
const sha1Res = calculateSHA1(input);
console.log("SHA1 Hash:", sha1Res.hash);

// Test SHA256
const sha256Res = calculateSHA256(input);
console.log("SHA256 Hash:", sha256Res.hash);

// Simulate Verification Logic
const verifyHash = md5Res.hash; // Simulate copy-pasting
const verifyInput = "test"; // Simulate re-typing
const res = calculateMD5(verifyInput);

if (res.hash.toLowerCase() === verifyHash.trim().toLowerCase()) {
    console.log("MD5 Verification: MATCH ✅");
} else {
    console.log("MD5 Verification: MISMATCH ❌");
    console.log("  Expected:", verifyHash.trim().toLowerCase());
    console.log("  Computed:", res.hash.toLowerCase());
}

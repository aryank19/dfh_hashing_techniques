import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Hash, Zap, Clock, Shield, Layers } from 'lucide-react';
import { calculateMD5 } from '../utils/md5';
import { calculateSHA1 } from '../utils/sha1';
import { calculateSHA256 } from '../utils/sha256';

const ComparisonPage = ({ onBack }) => {
    const [input, setInput] = useState('');
    const [results, setResults] = useState(null);

    useEffect(() => {
        if (!input) {
            setResults(null);
            return;
        }

        const startMd5 = performance.now();
        const md5 = calculateMD5(input);
        const timeMd5 = (performance.now() - startMd5).toFixed(2);

        const startSha1 = performance.now();
        const sha1 = calculateSHA1(input);
        const timeSha1 = (performance.now() - startSha1).toFixed(2);

        const startSha256 = performance.now();
        const sha256 = calculateSHA256(input);
        const timeSha256 = (performance.now() - startSha256).toFixed(2);

        setResults({ md5, sha1, sha256, timeMd5, timeSha1, timeSha256 });
    }, [input]);

    const specs = [
        { property: 'Algorithm', md5: 'MD5', sha1: 'SHA-1', sha256: 'SHA-256' },
        { property: 'Year', md5: '1992', sha1: '1995', sha256: '2001' },
        { property: 'Author', md5: 'Ron Rivest', sha1: 'NSA / NIST', sha256: 'NSA / NIST' },
        { property: 'Digest Size', md5: '128 bits', sha1: '160 bits', sha256: '256 bits' },
        { property: 'Hex Output', md5: '32 chars', sha1: '40 chars', sha256: '64 chars' },
        { property: 'Block Size', md5: '512 bits', sha1: '512 bits', sha256: '512 bits' },
        { property: 'Rounds', md5: '64 (4×16)', sha1: '80 (4×20)', sha256: '64 (4×16)' },
        { property: 'Buffers', md5: '4 (A–D)', sha1: '5 (A–E)', sha256: '8 (A–H)' },
        { property: 'Functions Used', md5: 'F, G, H, I', sha1: 'Ch, Parity, Maj', sha256: 'Ch, Maj, Σ, σ' },
        { property: 'Byte Order', md5: 'Little-Endian', sha1: 'Big-Endian', sha256: 'Big-Endian' },
        { property: 'Speed', md5: 'Fastest', sha1: 'Medium', sha256: 'Slowest' },
        { property: 'Collision Resistance', md5: 'Broken', sha1: 'Weak', sha256: 'Strong' },
        { property: 'Used In', md5: 'File checks', sha1: 'Git, Legacy', sha256: 'Bitcoin, SSL' }
    ];

    return (
        <div className="container mx-auto px-4 py-8 min-h-screen relative z-10">
            <div className="flex items-center justify-between mb-8">
                <button onClick={onBack} className="flex items-center text-slate-400 hover:text-cyan-400 transition-colors font-mono group">
                    <ArrowLeft className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform" />
                    Back
                </button>
                <h1 className="text-xl md:text-2xl font-bold font-mono text-cyan-400 uppercase tracking-wider">
                    Algorithm Comparison
                </h1>
                <div className="w-24"></div>
            </div>

            {/* Live Compare Input */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-8 max-w-2xl mx-auto">
                <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/50">
                    <div className="flex items-center mb-3 text-cyan-400">
                        <Zap className="w-4 h-4 mr-2" />
                        <h3 className="font-mono text-xs font-bold uppercase">Live Comparison</h3>
                    </div>
                    <p className="text-[11px] text-slate-500 mb-3">Enter text to see all 3 hashes generated side-by-side with timing</p>
                    <div className="flex gap-2">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Type something..."
                            className="grow bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-300 focus:border-cyan-500 focus:outline-none text-sm font-mono"
                        />
                    </div>

                    {results && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 space-y-2">
                            {[
                                { name: 'MD5', hash: results.md5.hash, time: results.timeMd5, color: 'text-cyan-400', border: 'border-cyan-500/30' },
                                { name: 'SHA-1', hash: results.sha1.hash, time: results.timeSha1, color: 'text-indigo-400', border: 'border-indigo-500/30' },
                                { name: 'SHA-256', hash: results.sha256.hash, time: results.timeSha256, color: 'text-emerald-400', border: 'border-emerald-500/30' }
                            ].map((item) => (
                                <div key={item.name} className={`p-3 rounded-lg bg-slate-800/50 border ${item.border}`}>
                                    <div className="flex items-center justify-between mb-1">
                                        <span className={`font-mono text-xs font-bold ${item.color}`}>{item.name}</span>
                                        <span className="text-[10px] text-slate-500 flex items-center gap-1">
                                            <Clock className="w-3 h-3" /> {item.time}ms
                                        </span>
                                    </div>
                                    <p className="font-mono text-xs text-slate-300 break-all select-all">{item.hash}</p>
                                </div>
                            ))}
                        </motion.div>
                    )}
                </div>
            </motion.div>

            {/* Specs Table */}
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
                <div className="overflow-x-auto rounded-xl border border-slate-800">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="bg-slate-800">
                                <th className="px-4 py-3 text-left text-slate-400 font-mono text-xs uppercase">Property</th>
                                <th className="px-4 py-3 text-center text-cyan-400 font-mono text-xs uppercase border-l border-slate-700">MD5</th>
                                <th className="px-4 py-3 text-center text-indigo-400 font-mono text-xs uppercase border-l border-slate-700">SHA-1</th>
                                <th className="px-4 py-3 text-center text-emerald-400 font-mono text-xs uppercase border-l border-slate-700">SHA-256</th>
                            </tr>
                        </thead>
                        <tbody>
                            {specs.map((row, idx) => (
                                <tr key={idx} className={`border-t border-slate-800 ${idx % 2 === 0 ? 'bg-slate-900/50' : 'bg-slate-900/20'} hover:bg-slate-800/50 transition-colors`}>
                                    <td className="px-4 py-2.5 text-slate-400 font-mono text-xs font-bold">{row.property}</td>
                                    <td className="px-4 py-2.5 text-center text-slate-300 text-xs font-mono border-l border-slate-800">{row.md5}</td>
                                    <td className="px-4 py-2.5 text-center text-slate-300 text-xs font-mono border-l border-slate-800">{row.sha1}</td>
                                    <td className="px-4 py-2.5 text-center text-slate-300 text-xs font-mono border-l border-slate-800">{row.sha256}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </motion.div>
        </div>
    );
};

export default ComparisonPage;

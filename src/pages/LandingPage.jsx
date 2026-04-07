import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Fingerprint, Lock, ChevronRight, Info, GitCompare } from 'lucide-react';

const LandingPage = ({ onSelect }) => {
    const algorithms = [
        {
            id: 'md5',
            name: 'MD5',
            fullName: 'Message Digest Algorithm 5',
            icon: <Fingerprint className="w-12 h-12 text-cyan-400" />,
            description: 'Produces a 128-bit hash value. Fast but broken for collision resistance.',
            color: 'border-cyan-500/50 hover:border-cyan-400',
            bgHover: 'hover:bg-cyan-950/30'
        },
        {
            id: 'sha1',
            name: 'SHA-1',
            fullName: 'Secure Hash Algorithm 1',
            icon: <Shield className="w-12 h-12 text-indigo-400" />,
            description: 'Produces a 160-bit hash value. Deprecated but historically significant.',
            color: 'border-indigo-500/50 hover:border-indigo-400',
            bgHover: 'hover:bg-indigo-950/30'
        },
        {
            id: 'sha256',
            name: 'SHA-256',
            fullName: 'Secure Hash Algorithm 256',
            icon: <Lock className="w-12 h-12 text-emerald-400" />,
            description: 'Produces a 256-bit hash. Standard for high security (e.g., Bitcoin).',
            color: 'border-emerald-500/50 hover:border-emerald-400',
            bgHover: 'hover:bg-emerald-950/30'
        }
    ];

    return (
        <div className="container mx-auto px-4 py-12 flex flex-col items-center justify-center min-h-screen relative z-10">
            {/* Header */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-12"
            >
                <span className="text-cyan-400 font-mono text-sm tracking-widest uppercase mb-2 block">Digital Forensics & Hacking Techniques</span>
                <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-linear-to-r from-cyan-400 to-indigo-500 mb-3">
                    Hashing Algorithm Visualizer
                </h1>
                <p className="text-slate-500 font-mono text-xs tracking-wider uppercase mb-4">— Microproject —</p>
                <p className="text-slate-400 max-w-2xl mx-auto">
                    Select an algorithm to explore its internal mechanics, step-by-step processes, and detailed educational breakdowns.
                </p>
            </motion.div>

            {/* About Section */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="w-full max-w-4xl mb-10 p-5 rounded-xl border border-slate-800 bg-slate-900/40 backdrop-blur-sm"
            >
                <div className="flex items-center gap-2 mb-3 text-cyan-400">
                    <Info className="w-4 h-4" />
                    <h3 className="font-mono text-xs font-bold uppercase tracking-wider">What is Hashing?</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-400">
                    <div>
                        <p className="text-slate-300 font-medium mb-1">🔐 Definition</p>
                        <p>A hash function takes any input (text, file, data) and produces a fixed-size "fingerprint". It's a one-way function — you can't reverse it to get the original data.</p>
                    </div>
                    <div>
                        <p className="text-slate-300 font-medium mb-1">🔍 Why in Digital Forensics?</p>
                        <p>Hashing is used to verify evidence integrity. If a file's hash changes, it means the data was tampered with. Courts rely on hash values to prove evidence hasn't been altered.</p>
                    </div>
                    <div>
                        <p className="text-slate-300 font-medium mb-1">⚡ Key Properties</p>
                        <p>Deterministic (same input = same hash), Fast to compute, Irreversible (one-way), Collision resistant (hard to find two inputs with same hash), Avalanche effect (tiny change = huge output change).</p>
                    </div>
                </div>
            </motion.div>

            {/* Algorithm Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl mb-8">
                {algorithms.map((algo, index) => (
                    <motion.div
                        key={algo.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 + index * 0.15 }}
                        className={`cyber-card cursor-pointer group backdrop-blur-sm bg-slate-900/80 ${algo.color} ${algo.bgHover}`}
                        onClick={() => onSelect(algo.id)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <div className="flex flex-col h-full">
                            <div className="mb-6 p-4 rounded-full bg-slate-800/50 w-fit self-center group-hover:scale-110 transition-transform duration-300">
                                {algo.icon}
                            </div>
                            <h2 className="text-2xl font-bold text-center mb-2 font-mono group-hover:text-white transition-colors">
                                {algo.name}
                            </h2>
                            <h3 className="text-xs text-center text-slate-500 uppercase tracking-wider mb-4 font-mono">
                                {algo.fullName}
                            </h3>
                            <p className="text-slate-400 text-center mb-8 grow text-sm">
                                {algo.description}
                            </p>
                            <div className="flex items-center justify-center text-sm font-medium opacity-60 group-hover:opacity-100 transition-opacity">
                                <span>Explore Internals</span>
                                <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Compare Button */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
            >
                <button
                    onClick={() => onSelect('compare')}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-700 bg-slate-900/50 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/50 transition-all font-mono text-sm group"
                >
                    <GitCompare className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
                    Compare All Algorithms Side-by-Side
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
            </motion.div>
        </div>
    );
};

export default LandingPage;

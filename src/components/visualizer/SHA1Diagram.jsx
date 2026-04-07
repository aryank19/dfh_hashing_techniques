import React from 'react';
import { motion } from 'framer-motion';

const SHA1Diagram = ({ step, stepIndex }) => {
    const { A, B, C, D, E } = step.buffers || { A: 0, B: 0, C: 0, D: 0, E: 0 };

    const toHex = (num) => {
        return (num >>> 0).toString(16).padStart(8, '0').toUpperCase();
    };

    return (
        <div className="p-4 border border-slate-700 rounded-lg bg-slate-900 shadow-inner">
            <div className="text-center mb-6">
                <h4 className="text-indigo-400 font-mono font-bold text-lg">{step.stage}</h4>
                <p className="text-slate-400 text-sm font-mono">{step.description}</p>
            </div>

            <div className="grid grid-cols-5 gap-2 mb-8">
                {['A', 'B', 'C', 'D', 'E'].map((label, idx) => (
                    <motion.div
                        key={label}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex flex-col items-center"
                    >
                        <div className="w-12 h-12 md:w-16 md:h-16 rounded-lg border-2 border-indigo-500/50 bg-slate-800 flex items-center justify-center mb-2 shadow-[0_0_15px_rgba(99,102,241,0.15)] relative overflow-hidden group">
                            <span className="text-xl md:text-2xl font-bold text-white relative z-10">{label}</span>
                            <div className="absolute inset-0 bg-indigo-500/10 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                        </div>
                        <div className="font-mono text-[10px] md:text-xs text-indigo-300 tracking-wider truncate w-full text-center">
                            {idx === 0 ? toHex(A) : idx === 1 ? toHex(B) : idx === 2 ? toHex(C) : idx === 3 ? toHex(D) : toHex(E)}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default SHA1Diagram;

import React from 'react';
import { motion } from 'framer-motion';

const MD5Diagram = ({ step, stepIndex }) => {
    // Buffers state from the current step
    const { A, B, C, D } = step.buffers || { A: 0, B: 0, C: 0, D: 0 };

    // Helper to format hex cleanly
    const toHex = (num) => {
        return (num >>> 0).toString(16).padStart(8, '0').toUpperCase();
    };

    return (
        <div className="p-4 border border-slate-700 rounded-lg bg-slate-900 shadow-inner">
            <div className="text-center mb-6">
                <h4 className="text-cyan-400 font-mono font-bold text-lg">{step.stage}</h4>
                <p className="text-slate-400 text-sm font-mono">{step.description}</p>
            </div>

            {/* Buffer Visualization (Diploma Syllabus Style Block Diagram) */}
            <div className="grid grid-cols-4 gap-4 mb-8">
                {['A', 'B', 'C', 'D'].map((label, idx) => (
                    <motion.div
                        key={label}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex flex-col items-center"
                    >
                        <div className="w-16 h-16 rounded-lg border-2 border-cyan-500/50 bg-slate-800 flex items-center justify-center mb-2 shadow-[0_0_15px_rgba(6,182,212,0.15)] relative overflow-hidden group">
                            <span className="text-2xl font-bold text-white relative z-10">{label}</span>
                            <div className="absolute inset-0 bg-cyan-500/10 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                        </div>
                        <div className="font-mono text-xs text-cyan-300 tracking-wider">
                            {idx === 0 ? toHex(A) : idx === 1 ? toHex(B) : idx === 2 ? toHex(C) : toHex(D)}
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Explanatory Diagram Overlay (Conceptual) */}
            <div className="relative h-32 border-t border-slate-800 pt-4 flex items-center justify-center">
                {step.stage.includes('Round') ? (
                    <div className="flex items-center space-x-4 opacity-80">
                        <div className="flex flex-col items-center">
                            <div className="text-xs text-slate-500 mb-1">Non-Linear Func</div>
                            <div className="px-3 py-1 rounded bg-indigo-900/50 border border-indigo-500/30 text-indigo-300 text-xs font-mono">
                                F(B,C,D)
                            </div>
                        </div>
                        <div className="text-slate-600">→</div>
                        <div className="flex flex-col items-center">
                            <div className="text-xs text-slate-500 mb-1">Add</div>
                            <div className="w-6 h-6 rounded-full border border-slate-600 flex items-center justify-center text-slate-400 text-xs">+</div>
                        </div>
                        <div className="text-slate-600">→</div>
                        <div className="flex flex-col items-center">
                            <div className="text-xs text-slate-500 mb-1">Rotate</div>
                            <div className="px-3 py-1 rounded bg-emerald-900/50 border border-emerald-500/30 text-emerald-300 text-xs font-mono">
                                {"<<< s"}
                            </div>
                        </div>
                        <div className="text-slate-600">→</div>
                        <div className="flex flex-col items-center">
                            <div className="text-xs text-slate-500 mb-1">New B</div>
                            <div className="w-8 h-8 rounded border border-cyan-500 bg-cyan-950 flex items-center justify-center text-cyan-400 font-bold text-xs">B'</div>
                        </div>
                    </div>
                ) : (
                    <p className="text-slate-600 italic text-sm text-center">
                        buffers initialized / output ready
                    </p>
                )}
            </div>
        </div>
    );
};

export default MD5Diagram;

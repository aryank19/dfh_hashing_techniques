import React from 'react';
import { motion } from 'framer-motion';

const SHA256Diagram = ({ step, stepIndex }) => {
    const { A, B, C, D, E, F, G, H } = step.buffers || {};

    const toHex = (num) => {
        return (num >>> 0).toString(16).padStart(8, '0').toUpperCase();
    };

    const buffers = [
        { l: 'A', v: A }, { l: 'B', v: B }, { l: 'C', v: C }, { l: 'D', v: D },
        { l: 'E', v: E }, { l: 'F', v: F }, { l: 'G', v: G }, { l: 'H', v: H }
    ];

    return (
        <div className="p-4 border border-slate-700 rounded-lg bg-slate-900 shadow-inner">
            <div className="text-center mb-6">
                <h4 className="text-emerald-400 font-mono font-bold text-lg">{step.stage}</h4>
                <p className="text-slate-400 text-sm font-mono">{step.description}</p>
            </div>

            <div className="grid grid-cols-4 md:grid-cols-8 gap-2 mb-4">
                {buffers.map((buf, idx) => (
                    <motion.div
                        key={buf.l}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex flex-col items-center"
                    >
                        <div className="w-10 h-10 md:w-12 md:h-12 rounded-lg border-2 border-emerald-500/50 bg-slate-800 flex items-center justify-center mb-2 shadow-[0_0_15px_rgba(16,185,129,0.15)] relative overflow-hidden group">
                            <span className="text-lg font-bold text-white relative z-10">{buf.l}</span>
                            <div className="absolute inset-0 bg-emerald-500/10 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                        </div>
                        <div className="font-mono text-[9px] md:text-[10px] text-emerald-300 tracking-wider truncate w-full text-center">
                            {toHex(buf.v)}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default SHA256Diagram;

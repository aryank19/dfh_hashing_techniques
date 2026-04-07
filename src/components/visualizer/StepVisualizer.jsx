import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Binary, Hash, Cpu, Layers, CheckCircle2, Info } from 'lucide-react';

const toHex = (num) => (num >>> 0).toString(16).padStart(8, '0').toUpperCase();

// Icon for step type
const StepIcon = ({ type }) => {
    switch (type) {
        case 'info': return <Binary className="w-5 h-5 text-cyan-400" />;
        case 'padding': return <Layers className="w-5 h-5 text-amber-400" />;
        case 'init': return <Hash className="w-5 h-5 text-indigo-400" />;
        case 'block-start': return <Cpu className="w-5 h-5 text-pink-400" />;
        case 'round': return <Cpu className="w-5 h-5 text-emerald-400" />;
        case 'add': return <Layers className="w-5 h-5 text-orange-400" />;
        case 'final': return <CheckCircle2 className="w-5 h-5 text-emerald-400" />;
        default: return <Info className="w-5 h-5 text-slate-400" />;
    }
};

const stepColor = (type) => {
    switch (type) {
        case 'info': return 'border-cyan-500/40';
        case 'padding': return 'border-amber-500/40';
        case 'init': return 'border-indigo-500/40';
        case 'block-start': return 'border-pink-500/40';
        case 'round': return 'border-emerald-500/40';
        case 'add': return 'border-orange-500/40';
        case 'final': return 'border-emerald-500/60';
        default: return 'border-slate-700';
    }
};

/* ─── Buffer Display ──────────────────────────── */
const BufferDisplay = ({ buffers, algorithm }) => {
    if (!buffers) return null;
    const entries = Object.entries(buffers);
    const cols = entries.length <= 5 ? `grid-cols-${entries.length}` : 'grid-cols-4 md:grid-cols-8';

    return (
        <div className={`grid ${cols} gap-2 my-4`}>
            {entries.map(([label, value], idx) => (
                <motion.div
                    key={label}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    className="flex flex-col items-center"
                >
                    <div className="w-12 h-12 rounded-lg border-2 border-cyan-500/40 bg-slate-800/80 flex items-center justify-center mb-1 text-lg font-bold text-white">
                        {label}
                    </div>
                    <div className="font-mono text-[10px] text-cyan-300 tracking-wider break-all text-center">
                        {toHex(value)}
                    </div>
                </motion.div>
            ))}
        </div>
    );
};

/* ─── ASCII Table ─────────────────────────────── */
const AsciiTable = ({ ascii }) => {
    if (!ascii || ascii.length === 0) return null;
    return (
        <div className="overflow-x-auto my-3">
            <table className="w-full text-xs font-mono border-collapse">
                <thead>
                    <tr className="bg-slate-800">
                        <th className="px-3 py-2 text-left text-slate-400 border-b border-slate-700">Char</th>
                        <th className="px-3 py-2 text-left text-slate-400 border-b border-slate-700">ASCII</th>
                        <th className="px-3 py-2 text-left text-slate-400 border-b border-slate-700">Binary</th>
                    </tr>
                </thead>
                <tbody>
                    {ascii.slice(0, 20).map((item, idx) => (
                        <tr key={idx} className="border-b border-slate-800 hover:bg-slate-800/50">
                            <td className="px-3 py-1.5 text-cyan-300 font-bold text-sm">'{item.char}'</td>
                            <td className="px-3 py-1.5 text-slate-300">{item.code}</td>
                            <td className="px-3 py-1.5 text-emerald-300">{item.binary}</td>
                        </tr>
                    ))}
                    {ascii.length > 20 && (
                        <tr><td colSpan={3} className="px-3 py-1.5 text-slate-500 italic">... and {ascii.length - 20} more characters</td></tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

/* ─── Padding Steps ───────────────────────────── */
const PaddingVisual = ({ paddingSteps }) => {
    if (!paddingSteps) return null;
    return (
        <div className="my-3 space-y-2">
            {paddingSteps.map((step, idx) => (
                <motion.div
                    key={idx}
                    initial={{ x: -10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-start gap-3"
                >
                    <div className="shrink-0 w-6 h-6 rounded-full bg-amber-900/50 border border-amber-500/30 flex items-center justify-center text-amber-400 text-xs font-bold mt-0.5">
                        {idx + 1}
                    </div>
                    <p className="text-sm text-slate-300 font-mono">{step}</p>
                </motion.div>
            ))}
        </div>
    );
};

/* ─── Init Values ─────────────────────────────── */
const InitValues = ({ initValues }) => {
    if (!initValues) return null;
    return (
        <div className="my-3 grid grid-cols-2 md:grid-cols-4 gap-2">
            {initValues.map((item, idx) => (
                <motion.div
                    key={idx}
                    initial={{ y: 10, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: idx * 0.08 }}
                    className="bg-slate-800/80 rounded-lg p-3 border border-indigo-500/20"
                >
                    <div className="text-indigo-400 font-bold text-sm">{item.name}</div>
                    <div className="font-mono text-xs text-cyan-300 mt-1">{item.hex}</div>
                    <div className="text-[10px] text-slate-500 mt-1">{item.purpose || item.value || item.source || ''}</div>
                </motion.div>
            ))}
        </div>
    );
};

/* ─── Round Info Block ────────────────────────── */
const RoundInfoBlock = ({ roundInfo }) => {
    if (!roundInfo) return null;
    return (
        <div className="my-3 space-y-2">
            {roundInfo.map((info, idx) => (
                <div key={idx} className="bg-slate-800/60 rounded-lg p-3 border border-slate-700/50">
                    <div className="text-xs text-pink-400 font-bold mb-1">
                        {info.round ? `Round ${info.round}` : info.label || `Phase ${idx + 1}`}
                    </div>
                    <div className="font-mono text-xs text-slate-300">{info.func || info.formula}</div>
                    {info.shifts && <div className="text-[10px] text-slate-500 mt-1">Shift amounts: {info.shifts}</div>}
                    {info.constant && <div className="text-[10px] text-slate-500 mt-1">{info.constant}</div>}
                    {info.ops && <div className="text-[10px] text-slate-500 mt-1">{info.ops}</div>}
                </div>
            ))}
        </div>
    );
};

/* ─── Round Diagram (visual formula) ──────────── */
const RoundDiagram = ({ step }) => {
    if (!step.formula) return null;
    return (
        <div className="my-4 p-4 bg-slate-800/60 rounded-lg border border-emerald-500/20">
            <div className="text-xs text-emerald-400 font-bold mb-2">ROUND FORMULA</div>
            <div className="font-mono text-sm text-white mb-3">{step.formula}</div>

            {step.funcName && (
                <div className="flex items-center gap-4 flex-wrap">
                    <div className="bg-indigo-900/40 rounded px-3 py-1.5 border border-indigo-500/30">
                        <span className="text-[10px] text-indigo-400 block">Function</span>
                        <span className="font-mono text-xs text-indigo-200">{step.funcName}</span>
                    </div>
                    <div className="text-slate-600">=</div>
                    <div className="bg-cyan-900/40 rounded px-3 py-1.5 border border-cyan-500/30">
                        <span className="text-[10px] text-cyan-400 block">Formula</span>
                        <span className="font-mono text-xs text-cyan-200">{step.funcFormula}</span>
                    </div>
                </div>
            )}
        </div>
    );
};

/* ─── Final Hash ──────────────────────────────── */
const FinalHash = ({ step }) => {
    if (!step.hash) return null;
    return (
        <div className="my-4 p-4 bg-emerald-900/20 rounded-lg border border-emerald-500/30 text-center">
            <div className="text-xs text-emerald-400 font-bold mb-2">FINAL HASH OUTPUT</div>
            <div className="font-mono text-lg text-emerald-300 tracking-wider break-all select-all">
                {step.hash}
            </div>
            <div className="text-xs text-slate-500 mt-2">{step.hash.length * 4} bits = {step.hash.length} hex characters</div>
        </div>
    );
};

/* ─── Single Step Card ────────────────────────── */
const StepCard = ({ step, stepIndex, algorithm }) => {
    const [expanded, setExpanded] = useState(
        step.type === 'final' || step.type === 'info' || step.type === 'init' || step.type === 'block-start'
    );

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: stepIndex * 0.05 }}
            className={`border rounded-xl overflow-hidden bg-slate-900/70 ${stepColor(step.type)} backdrop-blur-sm`}
        >
            {/* Header (always visible) */}
            <button
                onClick={() => setExpanded(!expanded)}
                className="w-full flex items-center justify-between p-4 text-left hover:bg-slate-800/50 transition-colors"
            >
                <div className="flex items-center gap-3">
                    <div className="shrink-0 w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700 text-xs font-bold text-slate-400">
                        {stepIndex + 1}
                    </div>
                    <StepIcon type={step.type} />
                    <div>
                        <h4 className="text-sm font-bold text-white">{step.stage}</h4>
                        <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">{step.description.slice(0, 80)}...</p>
                    </div>
                </div>
                {expanded ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
            </button>

            {/* Expanded Content */}
            <AnimatePresence>
                {expanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                    >
                        <div className="p-4 pt-0 border-t border-slate-800">
                            {/* Main Description */}
                            <p className="text-sm text-slate-300 leading-relaxed my-3">{step.description}</p>

                            {/* Detail Callout */}
                            {step.detail && (
                                <div className="bg-slate-800/60 rounded-lg p-3 border-l-2 border-cyan-500/50 my-3">
                                    <p className="text-xs text-cyan-300 font-mono">{step.detail}</p>
                                </div>
                            )}

                            {/* Type-specific content */}
                            {step.ascii && <AsciiTable ascii={step.ascii} />}
                            {step.paddingSteps && <PaddingVisual paddingSteps={step.paddingSteps} />}
                            {step.initValues && <InitValues initValues={step.initValues} />}
                            {step.roundInfo && <RoundInfoBlock roundInfo={step.roundInfo} />}
                            {step.type === 'round' && <RoundDiagram step={step} />}
                            {step.buffers && <BufferDisplay buffers={step.buffers} algorithm={algorithm} />}
                            {step.type === 'final' && <FinalHash step={step} />}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

/* ─── Main StepVisualizer ─────────────────────── */
const StepVisualizer = ({ steps, algorithm }) => {
    if (!steps || steps.length === 0) {
        return (
            <div className="text-center p-8 border border-dashed border-slate-700 rounded-lg">
                <p className="text-slate-400">No steps to display.</p>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {/* Progress indicator */}
            <div className="flex items-center gap-1 mb-4">
                {steps.map((step, idx) => (
                    <div
                        key={idx}
                        className={`h-1 grow rounded-full ${step.type === 'final' ? 'bg-emerald-500' :
                                step.type === 'round' ? 'bg-cyan-500' :
                                    step.type === 'block-start' ? 'bg-pink-500' :
                                        'bg-slate-700'
                            }`}
                    />
                ))}
            </div>

            {steps.map((step, idx) => (
                <StepCard key={idx} step={step} stepIndex={idx} algorithm={algorithm} />
            ))}
        </div>
    );
};

export default StepVisualizer;

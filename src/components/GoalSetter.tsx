// src/components/GoalSetter.tsx
'use client';

import { useState } from 'react';
import { Target, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDhikrStore } from '@/lib/store';
import { TARGET_PRESETS } from '@/lib/constants';

/**
 * Goal setting popover — allows user to set a target count
 * from presets (0/33/100/1000) or a custom value.
 */
export function GoalSetter() {
    const [open, setOpen] = useState(false);
    const [customValue, setCustomValue] = useState('');

    const target = useDhikrStore((s) => s.target);
    const setTarget = useDhikrStore((s) => s.setTarget);

    const handlePreset = (value: number) => {
        setTarget(value);
        setOpen(false);
    };

    const handleCustomSubmit = () => {
        const val = parseInt(customValue, 10);
        if (val > 0) {
            setTarget(val);
            setCustomValue('');
            setOpen(false);
        }
    };

    return (
        <div className="relative">
            <button
                onClick={() => setOpen(!open)}
                className="p-2 -mr-2 rounded-full text-zinc-600 hover:text-zinc-300 transition-colors"
                aria-label="Set goal"
            >
                <Target size={22} />
                {target > 0 && (
                    <span className="absolute -bottom-1 -right-1 text-[9px] font-bold text-zinc-400 bg-zinc-900 rounded px-1">
                        {target}
                    </span>
                )}
            </button>

            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: -8 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: -8 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-12 right-0 z-50 bg-surface border border-zinc-800 rounded-2xl p-4 shadow-2xl w-56"
                    >
                        {/* Close */}
                        <button
                            onClick={() => setOpen(false)}
                            className="absolute top-3 right-3 text-zinc-600 hover:text-zinc-300"
                        >
                            <X size={16} />
                        </button>

                        <p className="text-xs font-medium text-zinc-400 mb-3">Set Target</p>

                        {/* Preset buttons */}
                        <div className="grid grid-cols-2 gap-2 mb-3">
                            {TARGET_PRESETS.map((val) => (
                                <button
                                    key={val}
                                    onClick={() => handlePreset(val)}
                                    className={`px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${target === val
                                            ? 'bg-zinc-700 text-zinc-100'
                                            : 'bg-zinc-900 text-zinc-500 hover:bg-zinc-800 hover:text-zinc-300'
                                        }`}
                                >
                                    {val === 0 ? 'No limit' : val}
                                </button>
                            ))}
                        </div>

                        {/* Custom input */}
                        <div className="flex gap-2">
                            <input
                                type="number"
                                inputMode="numeric"
                                min={1}
                                placeholder="Custom..."
                                value={customValue}
                                onChange={(e) => setCustomValue(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleCustomSubmit()}
                                className="flex-1 px-3 py-2 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-zinc-200 placeholder:text-zinc-600 outline-none focus:border-zinc-600 transition-colors"
                            />
                            <button
                                onClick={handleCustomSubmit}
                                className="px-3 py-2 rounded-xl bg-zinc-800 text-zinc-300 text-sm font-medium hover:bg-zinc-700 transition-colors"
                            >
                                Set
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

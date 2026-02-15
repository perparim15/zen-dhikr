// src/components/CurrentDhikrDisplay.tsx
'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useDhikrStore } from '@/lib/store';
import { MODES } from '@/lib/constants';

/**
 * Shows the current dhikr label + arabic text above the counter.
 * Animates on mode change.
 */
export function CurrentDhikrDisplay() {
    const currentModeIndex = useDhikrStore((s) => s.currentModeIndex);
    const customDhikr = useDhikrStore((s) => s.settings.customDhikr);

    const mode = MODES[currentModeIndex];
    const label = mode.id === 'custom' ? customDhikr : mode.label;

    return (
        <div className="flex flex-col items-center gap-1 pointer-events-none">
            <AnimatePresence mode="wait">
                <motion.div
                    key={mode.id}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col items-center gap-1"
                >
                    <span
                        className={`text-[10px] uppercase tracking-[0.2em] font-medium opacity-50 ${mode.color}`}
                    >
                        Current Dhikr
                    </span>
                    <h2 className="text-lg font-semibold tracking-wide text-zinc-100">
                        {label}
                    </h2>
                    {mode.arabic && (
                        <p className="text-2xl text-zinc-500 leading-relaxed mt-0.5" dir="rtl">
                            {mode.arabic}
                        </p>
                    )}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}

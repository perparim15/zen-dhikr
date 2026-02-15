// src/components/SettingsSheet.tsx
'use client';

import { useState } from 'react';
import { Settings, X, Smartphone, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDhikrStore } from '@/lib/store';

/**
 * Slide-up settings panel with vibration toggle, sound toggle, and custom dhikr input.
 */
export function SettingsSheet() {
    const [open, setOpen] = useState(false);

    const settings = useDhikrStore((s) => s.settings);
    const toggleSetting = useDhikrStore((s) => s.toggleSetting);
    const setCustomDhikr = useDhikrStore((s) => s.setCustomDhikr);
    const lifetimeTotal = useDhikrStore((s) => s.lifetimeTotal);

    return (
        <>
            {/* Trigger */}
            <button
                onClick={() => setOpen(true)}
                className="p-2 -ml-2 rounded-full text-zinc-600 hover:text-zinc-300 transition-colors"
                aria-label="Settings"
            >
                <Settings size={22} />
            </button>

            <AnimatePresence>
                {open && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setOpen(false)}
                            className="fixed inset-0 bg-black/60 z-40"
                        />

                        {/* Sheet */}
                        <motion.div
                            initial={{ y: '100%' }}
                            animate={{ y: 0 }}
                            exit={{ y: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                            className="fixed bottom-0 left-0 right-0 z-50 bg-surface border-t border-zinc-800 rounded-t-3xl p-6 pb-10 max-h-[80vh] overflow-y-auto"
                        >
                            {/* Handle */}
                            <div className="w-10 h-1 bg-zinc-700 rounded-full mx-auto mb-6" />

                            {/* Header */}
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-lg font-semibold text-zinc-100">Settings</h3>
                                <button
                                    onClick={() => setOpen(false)}
                                    className="p-1 text-zinc-600 hover:text-zinc-300 transition-colors"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            {/* Vibration Toggle */}
                            <div className="flex items-center justify-between py-4 border-b border-zinc-800/50">
                                <div className="flex items-center gap-3">
                                    <Smartphone size={18} className="text-zinc-500" />
                                    <div>
                                        <p className="text-sm font-medium text-zinc-200">Vibration</p>
                                        <p className="text-xs text-zinc-600">Haptic feedback on each tap</p>
                                    </div>
                                </div>
                                <ToggleSwitch
                                    checked={settings.vibration}
                                    onChange={() => toggleSetting('vibration')}
                                />
                            </div>

                            {/* Sound Toggle */}
                            <div className="flex items-center justify-between py-4 border-b border-zinc-800/50">
                                <div className="flex items-center gap-3">
                                    <Volume2 size={18} className="text-zinc-500" />
                                    <div>
                                        <p className="text-sm font-medium text-zinc-200">Sound</p>
                                        <p className="text-xs text-zinc-600">Soft click on each count</p>
                                    </div>
                                </div>
                                <ToggleSwitch
                                    checked={settings.sound}
                                    onChange={() => toggleSetting('sound')}
                                />
                            </div>

                            {/* Custom Dhikr */}
                            <div className="py-4 border-b border-zinc-800/50">
                                <p className="text-sm font-medium text-zinc-200 mb-2">Custom Dhikr</p>
                                <input
                                    type="text"
                                    value={settings.customDhikr}
                                    onChange={(e) => setCustomDhikr(e.target.value)}
                                    placeholder="Enter your phrase..."
                                    className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-800 text-sm text-zinc-200 placeholder:text-zinc-600 outline-none focus:border-zinc-600 transition-colors"
                                />
                            </div>

                            {/* Lifetime Stats */}
                            <div className="pt-4">
                                <p className="text-xs text-zinc-600 uppercase tracking-wider mb-1">Lifetime Total</p>
                                <p className="text-2xl font-bold text-zinc-300 tabular-nums">
                                    {lifetimeTotal.toLocaleString()}
                                </p>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}

// ── Inline Toggle Switch ──

function ToggleSwitch({
    checked,
    onChange,
}: {
    checked: boolean;
    onChange: () => void;
}) {
    return (
        <button
            role="switch"
            aria-checked={checked}
            onClick={onChange}
            className={`relative w-11 h-6 rounded-full transition-colors duration-200 ${checked ? 'bg-emerald-500/80' : 'bg-zinc-800'
                }`}
        >
            <span
                className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform duration-200 ${checked ? 'translate-x-5' : 'translate-x-0'
                    }`}
            />
        </button>
    );
}

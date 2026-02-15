// src/components/ResetButton.tsx
'use client';

import { RotateCcw } from 'lucide-react';
import { useDhikrStore } from '@/lib/store';
import { MODES } from '@/lib/constants';

/**
 * Subtle reset button in the footer.
 * Only visible when the current count is > 0.
 */
export function ResetButton() {
    const counts = useDhikrStore((s) => s.counts);
    const currentModeIndex = useDhikrStore((s) => s.currentModeIndex);
    const resetCurrent = useDhikrStore((s) => s.resetCurrent);
    const settings = useDhikrStore((s) => s.settings);

    const mode = MODES[currentModeIndex];
    const count = counts[mode.id];

    const handleReset = () => {
        if (count === 0) return;
        resetCurrent();
        if (settings.vibration && navigator.vibrate) {
            navigator.vibrate(50);
        }
    };

    return (
        <button
            onClick={handleReset}
            disabled={count === 0}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full border text-xs font-medium transition-all ${count > 0
                    ? 'bg-zinc-900/80 border-zinc-800 text-zinc-500 hover:border-red-900/50 hover:text-red-400 active:bg-zinc-800'
                    : 'bg-transparent border-zinc-900 text-zinc-800 cursor-default'
                }`}
            aria-label="Reset current counter"
        >
            <RotateCcw size={14} />
            <span>Reset</span>
        </button>
    );
}

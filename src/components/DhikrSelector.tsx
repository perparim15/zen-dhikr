// src/components/DhikrSelector.tsx
'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useDhikrStore } from '@/lib/store';
import { MODES } from '@/lib/constants';

/**
 * Left/Right navigation arrows + mode indicator dots at the bottom.
 */
export function DhikrNavArrows() {
    const nextMode = useDhikrStore((s) => s.nextMode);
    const prevMode = useDhikrStore((s) => s.prevMode);

    return (
        <>
            <button
                onClick={(e) => { e.stopPropagation(); prevMode(); }}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-3 rounded-full text-zinc-700 hover:text-zinc-500 active:scale-90 transition-all z-30"
                aria-label="Previous dhikr"
            >
                <ChevronLeft size={36} strokeWidth={1.5} />
            </button>
            <button
                onClick={(e) => { e.stopPropagation(); nextMode(); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-3 rounded-full text-zinc-700 hover:text-zinc-500 active:scale-90 transition-all z-30"
                aria-label="Next dhikr"
            >
                <ChevronRight size={36} strokeWidth={1.5} />
            </button>
        </>
    );
}

/**
 * Horizontal dots showing which mode is active.
 */
export function ModeDots() {
    const currentModeIndex = useDhikrStore((s) => s.currentModeIndex);

    return (
        <div className="flex gap-2" role="tablist" aria-label="Dhikr modes">
            {MODES.map((mode, idx) => {
                const isActive = idx === currentModeIndex;
                // Convert text-X-400 → bg-X-400
                const bgClass = mode.color.replace('text-', 'bg-');

                return (
                    <div
                        key={mode.id}
                        role="tab"
                        aria-selected={isActive}
                        aria-label={mode.label}
                        className={`h-1.5 rounded-full transition-all duration-300 ${isActive
                                ? `w-6 ${bgClass} opacity-100`
                                : 'w-1.5 bg-zinc-700 opacity-40'
                            }`}
                    />
                );
            })}
        </div>
    );
}

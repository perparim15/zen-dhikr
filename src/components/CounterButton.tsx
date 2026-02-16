// src/components/CounterButton.tsx
'use client';

import { useCallback, useRef, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useDhikrStore } from '@/lib/store';
import { MODES } from '@/lib/constants';
import { ProgressRing } from './ProgressRing';
import { GoalCelebration } from './GoalCelebration';

/**
 * The giant tap-anywhere counter area.
 * Displays the current count with a progress ring and handles
 * tap (increment), long-press (reset), haptic feedback,
 * and goal celebration overlay.
 */
export function CounterButton() {
    const counts = useDhikrStore((s) => s.counts);
    const currentModeIndex = useDhikrStore((s) => s.currentModeIndex);
    const target = useDhikrStore((s) => s.target);
    const settings = useDhikrStore((s) => s.settings);
    const increment = useDhikrStore((s) => s.increment);
    const resetCurrent = useDhikrStore((s) => s.resetCurrent);

    const mode = MODES[currentModeIndex];
    const count = counts[mode.id];
    const progress = target > 0 ? Math.min(count / target, 1) : 0;

    const controls = useAnimation();
    const longPressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const isLongPress = useRef(false);

    // ── Goal celebration state ──
    const [showCelebration, setShowCelebration] = useState(false);

    /** Vibrate if enabled */
    const vibrate = useCallback(
        (pattern: number | number[]) => {
            if (settings.vibration && navigator.vibrate) {
                navigator.vibrate(pattern);
            }
        },
        [settings.vibration]
    );

    /** Handle tap to increment */
    const handleTap = useCallback(() => {
        if (isLongPress.current) return;

        increment();
        vibrate(10);

        // Check if the NEW count hits the target (count is pre-increment here,
        // so newCount = count + 1)
        const newCount = count + 1;
        if (target > 0 && newCount > 0 && newCount % target === 0) {
            // Trigger celebration — counting continues, no reset
            setShowCelebration(true);
        }

        // Micro-animation: quick scale bump
        controls.start({
            scale: [1, 0.95, 1],
            transition: { duration: 0.15, ease: 'easeOut' },
        });
    }, [increment, vibrate, controls, count, target]);

    /** Long-press start → begin timer for reset */
    const handlePointerDown = useCallback(() => {
        isLongPress.current = false;
        longPressTimer.current = setTimeout(() => {
            isLongPress.current = true;
            vibrate([50, 30, 50]);
            resetCurrent();
            controls.start({
                scale: [1, 1.05, 1],
                transition: { duration: 0.3 },
            });
        }, 600);
    }, [vibrate, resetCurrent, controls]);

    /** Long-press cancel */
    const handlePointerUp = useCallback(() => {
        if (longPressTimer.current) {
            clearTimeout(longPressTimer.current);
            longPressTimer.current = null;
        }
    }, []);

    /** Dismiss celebration — counting continues normally */
    const handleDismissCelebration = useCallback(() => {
        setShowCelebration(false);
    }, []);

    return (
        <>
            <div
                className="relative flex-1 flex items-center justify-center w-full cursor-pointer active:bg-white/[0.02] transition-colors duration-100"
                onClick={handleTap}
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                onPointerLeave={handlePointerUp}
                role="button"
                aria-label={`Count ${mode.label}. Current count: ${count}`}
                tabIndex={0}
            >
                {/* Progress Ring */}
                <ProgressRing
                    progress={progress}
                    accentHex={mode.accentHex}
                    size={260}
                    strokeWidth={3}
                />

                {/* The Giant Number */}
                <motion.span
                    animate={controls}
                    className={`text-giant font-bold tracking-tighter select-none pointer-events-none z-10 ${mode.color}`}
                    style={{ fontVariantNumeric: 'tabular-nums' }}
                >
                    {count}
                </motion.span>
            </div>

            {/* Goal Celebration Overlay */}
            <GoalCelebration
                show={showCelebration}
                accentHex={mode.accentHex}
                target={target}
                onDismiss={handleDismissCelebration}
            />
        </>
    );
}

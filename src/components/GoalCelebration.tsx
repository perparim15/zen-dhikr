// src/components/GoalCelebration.tsx
'use client';

import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';

/**
 * Uplifting messages shown when the user reaches their dhikr goal.
 * Rotated randomly to keep the experience fresh.
 */
const CELEBRATION_MESSAGES = [
    {
        primary: 'Masha\'Allah!',
        secondary: 'Your heart has remembered Allah beautifully.',
        arabic: 'مَا شَاءَ ٱللَّٰهُ',
    },
    {
        primary: 'Barakallahu Feek',
        secondary: 'May Allah bless you for this beautiful act of worship.',
        arabic: 'بَارَكَ ٱللَّٰهُ فِيكَ',
    },
    {
        primary: 'Alhamdulillah',
        secondary: 'You have done something beautiful for the sake of Allah.',
        arabic: 'ٱلْحَمْدُ لِلَّٰهِ',
    },
    {
        primary: 'SubhanAllah',
        secondary: 'Every dhikr is a light in your heart. Keep going.',
        arabic: 'سُبْحَانَ ٱللَّٰهِ',
    },
    {
        primary: 'May Allah Accept',
        secondary: 'Your remembrance of Allah is never wasted.',
        arabic: 'تَقَبَّلَ ٱللَّٰهُ',
    },
    {
        primary: 'Beautiful!',
        secondary: 'The tongue that remembers Allah is always blessed.',
        arabic: 'ٱللَّٰهُ أَكْبَرُ',
    },
];

/** Picks a random message, ensuring variety */
function getRandomMessage() {
    return CELEBRATION_MESSAGES[Math.floor(Math.random() * CELEBRATION_MESSAGES.length)];
}

interface GoalCelebrationProps {
    /** Whether the goal was just reached */
    show: boolean;
    /** The accent hex for the current dhikr mode */
    accentHex: string;
    /** The target number that was reached */
    target: number;
    /** Called when the celebration finishes or is dismissed */
    onDismiss: () => void;
}

/**
 * Full-screen celebration overlay when the user reaches their goal.
 * Shows an uplifting Islamic message with gentle radial glow + floating particles.
 * Auto-dismisses after 4 seconds, or tap to dismiss early.
 * Counting continues normally after dismissal — no reset.
 */
export function GoalCelebration({ show, accentHex, target, onDismiss }: GoalCelebrationProps) {
    const [message, setMessage] = useState(getRandomMessage);

    // Pick a new message each time the celebration triggers
    useEffect(() => {
        if (show) {
            setMessage(getRandomMessage());
        }
    }, [show]);

    // Auto-dismiss after 4 seconds
    useEffect(() => {
        if (!show) return;
        const timer = setTimeout(onDismiss, 4000);
        return () => clearTimeout(timer);
    }, [show, onDismiss]);

    // Haptic celebration pattern
    useEffect(() => {
        if (show && navigator.vibrate) {
            navigator.vibrate([40, 60, 40, 60, 80]);
        }
    }, [show]);

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    key="celebration"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    onClick={onDismiss}
                    className="fixed inset-0 z-50 flex flex-col items-center justify-center cursor-pointer select-none"
                >
                    {/* Radial glow background */}
                    <motion.div
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1.2, opacity: 0.3 }}
                        exit={{ scale: 1.5, opacity: 0 }}
                        transition={{ duration: 1.5, ease: 'easeOut' }}
                        className="absolute inset-0"
                        style={{
                            background: `radial-gradient(circle at 50% 45%, ${accentHex}22 0%, ${accentHex}08 40%, transparent 70%)`,
                        }}
                    />

                    {/* Floating particles */}
                    <CelebrationParticles accentHex={accentHex} />

                    {/* Content */}
                    <motion.div
                        initial={{ scale: 0.8, y: 20, opacity: 0 }}
                        animate={{ scale: 1, y: 0, opacity: 1 }}
                        exit={{ scale: 0.9, y: -10, opacity: 0 }}
                        transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                        className="relative z-10 flex flex-col items-center text-center px-8 max-w-sm"
                    >
                        {/* Star icon */}
                        <motion.div
                            initial={{ rotate: -30, scale: 0 }}
                            animate={{ rotate: 0, scale: 1 }}
                            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                        >
                            <Star
                                size={40}
                                fill={accentHex}
                                stroke={accentHex}
                                className="mb-4 opacity-80"
                            />
                        </motion.div>

                        {/* Arabic text */}
                        <motion.p
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 0.6, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-2xl mb-3 text-zinc-400"
                            dir="rtl"
                        >
                            {message.arabic}
                        </motion.p>

                        {/* Primary message */}
                        <motion.h2
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                            className="text-3xl font-bold mb-3"
                            style={{ color: accentHex }}
                        >
                            {message.primary}
                        </motion.h2>

                        {/* Secondary message */}
                        <motion.p
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.55 }}
                            className="text-base text-zinc-400 leading-relaxed mb-6"
                        >
                            {message.secondary}
                        </motion.p>

                        {/* Goal badge */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.7 }}
                            className="px-4 py-2 rounded-full border border-zinc-800 bg-zinc-900/80"
                        >
                            <span className="text-sm text-zinc-500 tabular-nums">
                                Goal reached: <span className="font-semibold text-zinc-300">{target}</span>
                            </span>
                        </motion.div>

                        {/* Tap hint */}
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.3 }}
                            transition={{ delay: 1.5 }}
                            className="text-[10px] text-zinc-600 mt-6 tracking-wider uppercase"
                        >
                            Tap anywhere to continue
                        </motion.p>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

// ── Floating Particles ──

/**
 * Gentle floating particles that rise upward during celebration.
 * Creates a sense of spiritual uplift without being distracting.
 */
function CelebrationParticles({ accentHex }: { accentHex: string }) {
    // Generate 12 particles with random positions and timing
    const particles = Array.from({ length: 12 }, (_, i) => ({
        id: i,
        x: 15 + Math.random() * 70,           // 15–85% horizontal spread
        delay: Math.random() * 1.2,            // staggered start
        duration: 2.5 + Math.random() * 2,     // 2.5–4.5s float time
        size: 3 + Math.random() * 4,           // 3–7px
        opacity: 0.15 + Math.random() * 0.25,  // subtle opacity
    }));

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {particles.map((p) => (
                <motion.div
                    key={p.id}
                    initial={{
                        x: `${p.x}vw`,
                        y: '100vh',
                        opacity: 0,
                        scale: 0.5,
                    }}
                    animate={{
                        y: '-10vh',
                        opacity: [0, p.opacity, p.opacity, 0],
                        scale: [0.5, 1, 1, 0.3],
                    }}
                    transition={{
                        duration: p.duration,
                        delay: p.delay,
                        ease: 'easeOut',
                    }}
                    className="absolute rounded-full"
                    style={{
                        width: p.size,
                        height: p.size,
                        backgroundColor: accentHex,
                    }}
                />
            ))}
        </div>
    );
}

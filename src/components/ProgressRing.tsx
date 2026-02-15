// src/components/ProgressRing.tsx
'use client';

import { motion } from 'framer-motion';

interface ProgressRingProps {
    /** Value between 0 and 1 */
    progress: number;
    /** Hex color for the ring stroke */
    accentHex: string;
    /** Diameter in pixels */
    size?: number;
    /** Stroke width in pixels */
    strokeWidth?: number;
}

/**
 * SVG circular progress ring.
 * Wraps around the giant counter number.
 */
export function ProgressRing({
    progress,
    accentHex,
    size = 240,
    strokeWidth = 3,
}: ProgressRingProps) {
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - progress * circumference;

    return (
        <svg
            width={size}
            height={size}
            className="absolute pointer-events-none"
            style={{ transform: 'rotate(-90deg)' }}
        >
            {/* Background track */}
            <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke="#262626"
                strokeWidth={strokeWidth}
                opacity={0.5}
            />
            {/* Progress arc */}
            <motion.circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={accentHex}
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeDasharray={circumference}
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset: offset }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                opacity={progress > 0 ? 0.7 : 0}
            />
        </svg>
    );
}

// src/lib/constants.ts

export type DhikrMode = 'astaghfirullah' | 'subhanallah' | 'alhamdulillah' | 'allahuakbar' | 'custom';

export interface DhikrConfig {
  id: DhikrMode;
  label: string;
  arabic?: string;
  /** Tailwind text color class */
  color: string;
  /** Tailwind bg gradient (from-…/10 to-transparent) */
  bgGradient: string;
  /** Raw hex for SVG strokes, shadows, etc. */
  accentHex: string;
}

export const MODES: DhikrConfig[] = [
  {
    id: 'astaghfirullah',
    label: 'Astaghfirullah',
    arabic: 'أَسْتَغْفِرُ ٱللَّٰهَ',
    color: 'text-violet-400',
    bgGradient: 'from-violet-500/10 to-transparent',
    accentHex: '#a78bfa',
  },
  {
    id: 'subhanallah',
    label: 'Subhanallah',
    arabic: 'سُبْحَانَ ٱللَّٰهِ',
    color: 'text-teal-400',
    bgGradient: 'from-teal-500/10 to-transparent',
    accentHex: '#2dd4bf',
  },
  {
    id: 'alhamdulillah',
    label: 'Alhamdulillah',
    arabic: 'ٱلْحَمْدُ لِلَّٰهِ',
    color: 'text-emerald-400',
    bgGradient: 'from-emerald-500/10 to-transparent',
    accentHex: '#34d399',
  },
  {
    id: 'allahuakbar',
    label: 'Allahu Akbar',
    arabic: 'ٱللَّٰهُ أَكْبَرُ',
    color: 'text-amber-400',
    bgGradient: 'from-amber-500/10 to-transparent',
    accentHex: '#fbbf24',
  },
  {
    id: 'custom',
    label: 'Custom',
    color: 'text-slate-400',
    bgGradient: 'from-slate-500/10 to-transparent',
    accentHex: '#94a3b8',
  },
];

/** Preset goal values users can pick quickly */
export const TARGET_PRESETS = [0, 33, 100, 1000] as const;

/** Default custom dhikr placeholder */
export const DEFAULT_CUSTOM_DHIKR = 'Salavat';
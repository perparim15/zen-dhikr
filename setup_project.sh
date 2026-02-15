#!/bin/bash

# Krijimi i strukturës së dosjeve
echo "Duke krijuar strukturën e dosjeve..."
mkdir -p src/components
mkdir -p src/lib
mkdir -p public/icons

# 1. Krijimi i src/lib/constants.ts
echo "Duke shkruar src/lib/constants.ts..."
cat << 'EOF' > src/lib/constants.ts
// src/lib/constants.ts

export type DhikrMode = 'subhanallah' | 'alhamdulillah' | 'allahuakbar' | 'astaghfirullah' | 'custom';

export interface DhikrConfig {
  id: DhikrMode;
  label: string;
  arabic?: string;
  color: string;      // Klasa Tailwind për tekstin
  bgGradient: string; // Gradient subtil për sfondin aktiv
  baseColorHex: string; // Për shadows ose canvas effects
}

export const MODES: DhikrConfig[] = [
  { 
    id: 'astaghfirullah', 
    label: 'Astaghfirullah', 
    arabic: 'أَسْتَغْفِرُ ٱللَّٰهَ',
    color: 'text-violet-400',
    bgGradient: 'from-violet-500/10 to-transparent',
    baseColorHex: '#a78bfa'
  },
  { 
    id: 'subhanallah', 
    label: 'Subhanallah', 
    arabic: 'سُبْحَانَ ٱللَّٰهِ',
    color: 'text-sky-400',
    bgGradient: 'from-sky-500/10 to-transparent',
    baseColorHex: '#38bdf8'
  },
  { 
    id: 'alhamdulillah', 
    label: 'Alhamdulillah', 
    arabic: 'ٱلْحَمْدُ لِلَّٰهِ',
    color: 'text-emerald-400',
    bgGradient: 'from-emerald-500/10 to-transparent',
    baseColorHex: '#34d399'
  },
  { 
    id: 'allahuakbar', 
    label: 'Allahu Akbar', 
    arabic: 'ٱللَّٰهُ أَكْبَرُ',
    color: 'text-amber-400',
    bgGradient: 'from-amber-500/10 to-transparent',
    baseColorHex: '#fbbf24'
  },
  { 
    id: 'custom', 
    label: 'Salavat / Custom', 
    color: 'text-slate-300',
    bgGradient: 'from-slate-500/10 to-transparent',
    baseColorHex: '#cbd5e1'
  }
];

export const TARGET_PRESETS = [33, 100, 1000];
EOF

# 2. Krijimi i src/lib/store.ts
echo "Duke shkruar src/lib/store.ts..."
cat << 'EOF' > src/lib/store.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { DhikrMode, MODES } from './constants';

interface AppSettings {
  vibration: boolean;
  sound: boolean;
  theme: 'dark';
}

interface DhikrState {
  counts: Record<DhikrMode, number>;
  lifetimeCount: number;
  currentModeIndex: number;
  target: number;
  settings: AppSettings;

  increment: () => void;
  resetCurrent: () => void;
  setModeIndex: (index: number) => void;
  nextMode: () => void;
  prevMode: () => void;
  setTarget: (target: number) => void;
  toggleSetting: (key: keyof AppSettings) => void;
}

export const useDhikrStore = create<DhikrState>()(
  persist(
    (set, get) => ({
      counts: {
        subhanallah: 0,
        alhamdulillah: 0,
        allahuakbar: 0,
        astaghfirullah: 0,
        custom: 0,
      },
      lifetimeCount: 0,
      currentModeIndex: 0,
      target: 33,
      settings: {
        vibration: true,
        sound: false,
        theme: 'dark',
      },

      increment: () => {
        const { currentModeIndex, counts, lifetimeCount } = get();
        const modeId = MODES[currentModeIndex].id;
        
        set({
          counts: { ...counts, [modeId]: counts[modeId] + 1 },
          lifetimeCount: lifetimeCount + 1
        });
      },

      resetCurrent: () => {
        const { currentModeIndex, counts } = get();
        const modeId = MODES[currentModeIndex].id;
        set({ counts: { ...counts, [modeId]: 0 } });
      },

      setModeIndex: (index) => set({ currentModeIndex: index }),
      
      nextMode: () => {
        const { currentModeIndex } = get();
        set({ currentModeIndex: (currentModeIndex + 1) % MODES.length });
      },

      prevMode: () => {
        const { currentModeIndex } = get();
        set({ currentModeIndex: (currentModeIndex - 1 + MODES.length) % MODES.length });
      },

      setTarget: (target) => set({ target }),

      toggleSetting: (key) => set((state) => ({
        settings: { ...state.settings, [key]: !state.settings[key] }
      })),
    }),
    {
      name: 'zen-dhikr-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
EOF

# 3. Krijimi i src/app/globals.css
echo "Duke shkruar src/app/globals.css..."
cat << 'EOF' > src/app/globals.css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --background: #09090b;
  --foreground: #e4e4e7;
}

@layer base {
  body {
    @apply bg-[var(--background)] text-[var(--foreground)] antialiased overflow-hidden selection:bg-emerald-500/30;
    overscroll-behavior-y: none;
    -webkit-tap-highlight-color: transparent;
  }
}

.text-giant {
  font-size: clamp(6rem, 20vh, 14rem);
  line-height: 1;
}
EOF

# 4. Krijimi i src/app/layout.tsx
echo "Duke shkruar src/app/layout.tsx..."
cat << 'EOF' > src/app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Zen Dhikr",
  description: "Minimalist Dhikr Counter",
  manifest: "/manifest.json",
  themeColor: "#09090b",
  viewport: "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
EOF

# 5. Krijimi i src/app/page.tsx
echo "Duke shkruar src/app/page.tsx..."
cat << 'EOF' > src/app/page.tsx
'use client';

import { useEffect, useState } from 'react';
import { useDhikrStore } from '@/lib/store';
import { MODES } from '@/lib/constants';
import { Settings, RotateCcw, ChevronLeft, ChevronRight, Menu } from 'lucide-react';
import { clsx } from 'clsx';

export default function Home() {
  const counts = useDhikrStore((state) => state.counts);
  const currentIdx = useDhikrStore((state) => state.currentModeIndex);
  const target = useDhikrStore((state) => state.target);
  const settings = useDhikrStore((state) => state.settings);
  const increment = useDhikrStore((state) => state.increment);
  const resetCurrent = useDhikrStore((state) => state.resetCurrent);
  const nextMode = useDhikrStore((state) => state.nextMode);
  const prevMode = useDhikrStore((state) => state.prevMode);
  
  const [feedback, setFeedback] = useState<'none' | 'tap' | 'target'>('none');
  const [isClient, setIsClient] = useState(false);

  const currentMode = MODES[currentIdx];
  const currentCount = counts[currentMode.id];
  const progress = Math.min((currentCount / target) * 100, 100);

  useEffect(() => { setIsClient(true); }, []);

  const triggerFeedback = (type: 'tap' | 'target') => {
    if (!isClient) return;
    setFeedback(type);
    setTimeout(() => setFeedback('none'), type === 'target' ? 300 : 100);

    if (settings.vibration && navigator.vibrate) {
      if (type === 'tap') navigator.vibrate(10);
      if (type === 'target') navigator.vibrate([50, 50, 50]);
    }
  };

  const handleTap = () => {
    const newCount = currentCount + 1;
    increment();
    if (target > 0 && newCount % target === 0) {
      triggerFeedback('target');
    } else {
      triggerFeedback('tap');
    }
  };

  const handleReset = () => {
    if (confirm('A dëshiron ta zerosh këtë numërues?')) {
      resetCurrent();
      if (navigator.vibrate) navigator.vibrate(50);
    }
  };

  if (!isClient) return <div className="h-screen w-full bg-[#09090b]" />;

  return (
    <main className="relative flex flex-col h-[100dvh] w-full overflow-hidden select-none touch-none">
      <div className={clsx(
        "absolute inset-0 opacity-20 transition-colors duration-700 bg-gradient-to-b",
        currentMode.bgGradient
      )} />

      <header className="z-20 h-16 flex items-center justify-between px-6 pt-4 shrink-0">
        <button className="p-2 -ml-2 rounded-full text-zinc-500 hover:text-zinc-200 transition-colors">
          <Settings size={24} />
        </button>
        
        <div className="flex flex-col items-center">
          <span className={clsx("text-[10px] uppercase tracking-[0.2em] font-medium opacity-60", currentMode.color)}>
            Modi Aktual
          </span>
          <h2 className="text-sm font-semibold tracking-wide text-zinc-200">{currentMode.label}</h2>
        </div>

        <button className="p-2 -mr-2 rounded-full text-zinc-500 hover:text-zinc-200 transition-colors">
          <Menu size={24} /> 
        </button>
      </header>

      <section className="relative flex-1 flex flex-col items-center justify-center z-10">
        <div 
          className="absolute inset-0 z-0 active:bg-white/5 transition-colors duration-100"
          onClick={handleTap}
        />
        <div className="absolute top-10 w-full px-12 flex items-center justify-center pointer-events-none opacity-80">
          <div className="h-1.5 w-full max-w-xs bg-zinc-800 rounded-full overflow-hidden">
             <div 
               className="h-full transition-all duration-300 ease-out rounded-full"
               style={{ width: `${progress}%`, backgroundColor: currentMode.baseColorHex }}
             />
          </div>
        </div>
        <div className={clsx(
          "pointer-events-none transition-transform duration-100 will-change-transform z-10 flex flex-col items-center",
          feedback === 'tap' && "scale-[0.97]",
          feedback === 'target' && "scale-110",
          currentMode.color
        )}>
          <span className="text-giant font-bold tabular-nums tracking-tighter filter drop-shadow-2xl">
            {currentCount}
          </span>
        </div>
        <div className="mt-8 pointer-events-none z-10 text-center px-6">
          {currentMode.arabic && (
            <p className="text-3xl font-serif text-zinc-400 mb-2 leading-relaxed opacity-90">
              {currentMode.arabic}
            </p>
          )}
        </div>
        <button onClick={prevMode} className="absolute left-4 p-4 rounded-full text-zinc-800 hover:text-zinc-600 active:scale-90 transition-all z-20">
          <ChevronLeft size={40} strokeWidth={1.5} />
        </button>
        <button onClick={nextMode} className="absolute right-4 p-4 rounded-full text-zinc-800 hover:text-zinc-600 active:scale-90 transition-all z-20">
          <ChevronRight size={40} strokeWidth={1.5} />
        </button>
      </section>

      <footer className="h-24 z-20 shrink-0 flex flex-col items-center justify-end pb-8">
        <button onClick={handleReset} className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-zinc-900/80 border border-zinc-800 text-zinc-500 text-xs font-medium hover:border-red-900/50 hover:text-red-400 active:bg-zinc-800 transition-all mb-4">
          <RotateCcw size={14} />
          <span>Reset</span>
        </button>
        <div className="flex gap-2.5">
          {MODES.map((mode, idx) => (
            <div key={mode.id} className={clsx(
                "h-1.5 rounded-full transition-all duration-300",
                idx === currentIdx ? "w-6 opacity-100" : "w-1.5 opacity-30 bg-zinc-600",
                idx === currentIdx && mode.color.replace('text-', 'bg-')
              )}
            />
          ))}
        </div>
      </footer>
    </main>
  );
}
EOF

# 6. Krijimi i public/manifest.json
echo "Duke shkruar public/manifest.json..."
cat << 'EOF' > public/manifest.json
{
  "name": "Zen Dhikr",
  "short_name": "Dhikr",
  "description": "Minimalist Dhikr Counter",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#09090b",
  "theme_color": "#09090b",
  "orientation": "portrait",
  "icons": [
    {
      "src": "/icons/icon-192x192.png",
      "sizes": "192x192",
      "type": "image/png"
    },
    {
      "src": "/icons/icon-512x512.png",
      "sizes": "512x512",
      "type": "image/png"
    }
  ]
}
EOF

echo "Përfundoi! Strukturimi i skedarëve u krye me sukses."
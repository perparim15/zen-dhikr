'use client';

import { useEffect, useState } from 'react';
import { useDhikrStore } from '@/lib/store';
import { MODES } from '@/lib/constants';
import { clsx } from 'clsx';

import { CounterButton } from '@/components/CounterButton';
import { CurrentDhikrDisplay } from '@/components/CurrentDhikrDisplay';
import { DhikrNavArrows, ModeDots } from '@/components/DhikrSelector';
import { GoalSetter } from '@/components/GoalSetter';
import { SettingsSheet } from '@/components/SettingsSheet';
import { ResetButton } from '@/components/ResetButton';

export default function Home() {
  const currentModeIndex = useDhikrStore((s) => s.currentModeIndex);
  const target = useDhikrStore((s) => s.target);
  const counts = useDhikrStore((s) => s.counts);
  const lifetimeTotal = useDhikrStore((s) => s.lifetimeTotal);

  const mode = MODES[currentModeIndex];
  const count = counts[mode.id];

  // Hydration guard
  const [isClient, setIsClient] = useState(false);
  useEffect(() => { setIsClient(true); }, []);

  if (!isClient) {
    return <div className="h-screen w-full bg-[#0a0a0a]" />;
  }

  return (
    <main className="relative flex flex-col h-[100dvh] w-full overflow-hidden select-none touch-none">

      {/* ── Ambient Background Glow ── */}
      <div
        className={clsx(
          'absolute inset-0 bg-gradient-to-b animate-breathe pointer-events-none',
          mode.bgGradient
        )}
      />

      {/* ── Header ── */}
      <header className="relative z-20 flex items-center justify-between px-5 pt-safe-top h-16 shrink-0">
        <SettingsSheet />

        <CurrentDhikrDisplay />

        <GoalSetter />
      </header>

      {/* ── Counter Area ── */}
      <section className="relative flex-1 flex flex-col items-center justify-center z-10">
        {/* Nav Arrows */}
        <DhikrNavArrows />

        {/* Counter + Progress Ring */}
        <CounterButton />

        {/* Target indicator */}
        {target > 0 && (
          <div className="absolute bottom-8 pointer-events-none z-10">
            <span className="text-xs text-zinc-600 tabular-nums">
              {count} / {target}
            </span>
          </div>
        )}
      </section>

      {/* ── Footer ── */}
      <footer className="relative z-20 flex flex-col items-center gap-3 pb-8 shrink-0">
        <ResetButton />

        <ModeDots />

        {/* Lifetime total — very subtle */}
        <p className="text-[10px] text-zinc-700 tabular-nums tracking-wider">
          Total: {lifetimeTotal.toLocaleString()}
        </p>
      </footer>
    </main>
  );
}
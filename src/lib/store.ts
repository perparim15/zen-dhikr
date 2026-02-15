// src/lib/store.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { DhikrMode, MODES, DEFAULT_CUSTOM_DHIKR } from './constants';
import { idbStorage } from './storage';

// ── Types ──

interface AppSettings {
  vibration: boolean;
  sound: boolean;
  customDhikr: string;
}

interface DhikrState {
  // ── State ──
  counts: Record<DhikrMode, number>;
  lifetimeCounts: Record<DhikrMode, number>;
  lifetimeTotal: number;
  currentModeIndex: number;
  /** 0 = no target; otherwise 33, 100, 1000, or custom */
  target: number;
  settings: AppSettings;

  // ── Actions ──
  increment: () => void;
  resetCurrent: () => void;
  setModeIndex: (index: number) => void;
  nextMode: () => void;
  prevMode: () => void;
  setTarget: (n: number) => void;
  setCustomDhikr: (phrase: string) => void;
  toggleSetting: (key: 'vibration' | 'sound') => void;
}

// ── Initial counts object ──
const zeroCounts = (): Record<DhikrMode, number> => ({
  astaghfirullah: 0,
  subhanallah: 0,
  alhamdulillah: 0,
  allahuakbar: 0,
  custom: 0,
});

// ── Store ──

export const useDhikrStore = create<DhikrState>()(
  persist(
    (set, get) => ({
      // --- Initial State ---
      counts: zeroCounts(),
      lifetimeCounts: zeroCounts(),
      lifetimeTotal: 0,
      currentModeIndex: 0,
      target: 33,
      settings: {
        vibration: true,
        sound: false,
        customDhikr: DEFAULT_CUSTOM_DHIKR,
      },

      // --- Actions ---

      increment: () => {
        const { currentModeIndex, counts, lifetimeCounts, lifetimeTotal } = get();
        const modeId = MODES[currentModeIndex].id;

        set({
          counts: { ...counts, [modeId]: counts[modeId] + 1 },
          lifetimeCounts: { ...lifetimeCounts, [modeId]: lifetimeCounts[modeId] + 1 },
          lifetimeTotal: lifetimeTotal + 1,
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

      setTarget: (n) => set({ target: n }),

      setCustomDhikr: (phrase) =>
        set((state) => ({
          settings: { ...state.settings, customDhikr: phrase },
        })),

      toggleSetting: (key) =>
        set((state) => ({
          settings: { ...state.settings, [key]: !state.settings[key] },
        })),
    }),
    {
      name: 'zen-dhikr-storage',
      storage: createJSONStorage(() => idbStorage),
    }
  )
);

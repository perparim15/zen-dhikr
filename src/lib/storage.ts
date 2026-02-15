// src/lib/storage.ts
// idb-keyval wrapper that implements Zustand's StateStorage interface

import { get, set, del } from 'idb-keyval';
import type { StateStorage } from 'zustand/middleware';

/**
 * Custom storage adapter using idb-keyval (IndexedDB).
 * Falls back to localStorage if IndexedDB is unavailable.
 */
export const idbStorage: StateStorage = {
    getItem: async (name: string): Promise<string | null> => {
        try {
            return (await get(name)) ?? null;
        } catch {
            // Fallback for SSR or environments without IndexedDB
            if (typeof window !== 'undefined') {
                return localStorage.getItem(name);
            }
            return null;
        }
    },

    setItem: async (name: string, value: string): Promise<void> => {
        try {
            await set(name, value);
        } catch {
            if (typeof window !== 'undefined') {
                localStorage.setItem(name, value);
            }
        }
    },

    removeItem: async (name: string): Promise<void> => {
        try {
            await del(name);
        } catch {
            if (typeof window !== 'undefined') {
                localStorage.removeItem(name);
            }
        }
    },
};

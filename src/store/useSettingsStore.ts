import AsyncStorage from '@react-native-async-storage/async-storage';
import {create} from 'zustand';
import {createJSONStorage, persist} from 'zustand/middleware';
import type {ThemeMode} from '../types';
import {DEFAULT_CURRENCY_CODE} from '../data/currencies';

interface SettingsState {
  themeMode: ThemeMode;
  currencyCode: string;
  hasOnboarded: boolean;
  /** Flips true once AsyncStorage has rehydrated — used to gate the splash. */
  hydrated: boolean;

  setThemeMode: (mode: ThemeMode) => void;
  setCurrency: (code: string) => void;
  completeOnboarding: () => void;
  resetSettings: () => void;
  setHydrated: () => void;
}

/**
 * Persisted user preferences. Only the three preference fields are written to
 * disk; `hydrated` is runtime-only.
 */
export const useSettingsStore = create<SettingsState>()(
  persist(
    set => ({
      themeMode: 'system',
      currencyCode: DEFAULT_CURRENCY_CODE,
      hasOnboarded: false,
      hydrated: false,

      setThemeMode: mode => set({themeMode: mode}),
      setCurrency: code => set({currencyCode: code}),
      completeOnboarding: () => set({hasOnboarded: true}),
      resetSettings: () =>
        set({themeMode: 'system', currencyCode: DEFAULT_CURRENCY_CODE}),
      setHydrated: () => set({hydrated: true}),
    }),
    {
      name: 'ecp.settings',
      storage: createJSONStorage(() => AsyncStorage),
      partialize: ({themeMode, currencyCode, hasOnboarded}) => ({
        themeMode,
        currencyCode,
        hasOnboarded,
      }),
      onRehydrateStorage: () => state => {
        state?.setHydrated();
      },
    },
  ),
);

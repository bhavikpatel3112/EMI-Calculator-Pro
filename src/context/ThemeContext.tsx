import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {Appearance, ColorSchemeName} from 'react-native';
import {colorScheme as nwColorScheme} from 'nativewind';
import {AppTheme, darkTheme, lightTheme} from '../constants/theme';
import type {ThemeMode} from '../types';
import {useSettingsStore} from '../store/useSettingsStore';

interface ThemeContextValue {
  theme: AppTheme;
  mode: ThemeMode;
  isDark: boolean;
  setMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const resolveScheme = (
  mode: ThemeMode,
  system: ColorSchemeName,
): 'light' | 'dark' => {
  if (mode === 'system') {
    return system === 'dark' ? 'dark' : 'light';
  }
  return mode;
};

/**
 * Single source of truth for theming. It keeps three things in sync:
 *  1. the persisted theme mode (light/dark/system),
 *  2. NativeWind's color scheme (so `dark:` classes respond), and
 *  3. the imperative `AppTheme` object consumed by charts / status bar.
 */
export const ThemeProvider: React.FC<{children: React.ReactNode}> = ({
  children,
}) => {
  const mode = useSettingsStore(state => state.themeMode);
  const setThemeMode = useSettingsStore(state => state.setThemeMode);

  const [systemScheme, setSystemScheme] = useState<ColorSchemeName>(
    Appearance.getColorScheme(),
  );

  // Track OS-level appearance changes for the "system" mode.
  useEffect(() => {
    const sub = Appearance.addChangeListener(({colorScheme}) =>
      setSystemScheme(colorScheme),
    );
    return () => sub.remove();
  }, []);

  const scheme = resolveScheme(mode, systemScheme);

  // Drive NativeWind so Tailwind `dark:` variants match our resolved scheme.
  useEffect(() => {
    nwColorScheme.set(mode === 'system' ? 'system' : mode);
  }, [mode]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme: scheme === 'dark' ? darkTheme : lightTheme,
      mode,
      isDark: scheme === 'dark',
      setMode: setThemeMode,
    }),
    [scheme, mode, setThemeMode],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

/** Access the active theme, scheme and setter. */
export const useTheme = (): ThemeContextValue => {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
};

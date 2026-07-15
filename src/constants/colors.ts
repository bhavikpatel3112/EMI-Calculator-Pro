/**
 * Raw color values.
 *
 * NativeWind classes cover most styling, but charts (SVG), the status bar,
 * gradients and vector icons need imperative color values — those read from
 * the palettes below via the theme.
 */

export const palette = {
  primary: '#2563EB',
  primaryLight: '#3B82F6',
  primaryDark: '#1D4ED8',
  primarySoft: '#DBEAFE',

  secondary: '#0EA5E9',
  secondarySoft: '#E0F2FE',

  accent: '#10B981',
  accentSoft: '#D1FAE5',

  success: '#22C55E',
  warning: '#F59E0B',
  danger: '#EF4444',

  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',
} as const;

/** Colors for the light theme. */
export const lightColors = {
  primary: palette.primary,
  secondary: palette.secondary,
  accent: palette.accent,
  success: palette.success,
  warning: palette.warning,
  danger: palette.danger,

  canvas: '#F8FAFC',
  surface: '#FFFFFF',
  surfaceAlt: '#F1F5F9',

  text: '#0F172A',
  textMuted: '#64748B',
  textInverse: '#FFFFFF',

  border: '#E2E8F0',
  overlay: 'rgba(15, 23, 42, 0.45)',

  // Chart segments
  principal: palette.primary,
  interest: palette.accent,

  shadow: '#0F172A',
} as const;

/** Colors for the dark theme. */
export const darkColors = {
  primary: '#3B82F6',
  secondary: '#38BDF8',
  accent: '#34D399',
  success: '#4ADE80',
  warning: '#FBBF24',
  danger: '#F87171',

  canvas: '#0B1120',
  surface: '#141C2E',
  surfaceAlt: '#1E293B',

  text: '#F1F5F9',
  textMuted: '#94A3B8',
  textInverse: '#0B1120',

  border: '#243149',
  overlay: 'rgba(0, 0, 0, 0.6)',

  principal: '#3B82F6',
  interest: '#34D399',

  shadow: '#000000',
} as const;

export type ThemeColors = typeof lightColors;

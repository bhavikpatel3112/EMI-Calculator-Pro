import {TextStyle} from 'react-native';

/**
 * Typography scale. We rely on the platform System font for a native feel
 * and premium legibility; weights map to Material 3's type roles.
 */
export const fontSize = {
  xs: 11,
  sm: 13,
  base: 15,
  md: 16,
  lg: 18,
  xl: 20,
  '2xl': 24,
  '3xl': 30,
  '4xl': 36,
  '5xl': 44,
} as const;

export const fontWeight = {
  regular: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
  extrabold: '800',
} as const satisfies Record<string, TextStyle['fontWeight']>;

export const lineHeight = {
  tight: 1.15,
  normal: 1.35,
  relaxed: 1.6,
} as const;

/** Ready-made text style presets. */
export const typography = {
  display: {
    fontSize: fontSize['4xl'],
    fontWeight: fontWeight.extrabold,
    letterSpacing: -0.5,
  },
  h1: {fontSize: fontSize['3xl'], fontWeight: fontWeight.bold},
  h2: {fontSize: fontSize['2xl'], fontWeight: fontWeight.bold},
  h3: {fontSize: fontSize.xl, fontWeight: fontWeight.semibold},
  title: {fontSize: fontSize.lg, fontWeight: fontWeight.semibold},
  body: {fontSize: fontSize.base, fontWeight: fontWeight.regular},
  label: {fontSize: fontSize.sm, fontWeight: fontWeight.medium},
  caption: {fontSize: fontSize.xs, fontWeight: fontWeight.medium},
} as const satisfies Record<string, TextStyle>;

export type FontSize = keyof typeof fontSize;

/** 4pt spacing scale used across paddings, margins and gaps. */
export const spacing = {
  none: 0,
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 56,
  '6xl': 72,
} as const;

/** Corner radii. */
export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 28,
  '3xl': 34,
  full: 9999,
} as const;

/** Minimum touch target per Material accessibility guidance (48dp). */
export const HIT_SLOP = {top: 8, bottom: 8, left: 8, right: 8} as const;
export const MIN_TOUCH = 48;

export type Spacing = keyof typeof spacing;

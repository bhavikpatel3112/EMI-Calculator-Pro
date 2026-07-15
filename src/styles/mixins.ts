/**
 * Small style helpers shared across components.
 */

/**
 * Appends an alpha channel to a 6-digit hex color.
 * @param hex   e.g. "#2563EB"
 * @param alpha 0-1 opacity
 */
export const withAlpha = (hex: string, alpha: number): string => {
  const clamped = Math.min(Math.max(alpha, 0), 1);
  const value = Math.round(clamped * 255)
    .toString(16)
    .padStart(2, '0');
  return `${hex}${value}`;
};

/** A translucent tint (12% by default) — used for icon chips. */
export const tint = (hex: string, alpha = 0.13): string => withAlpha(hex, alpha);

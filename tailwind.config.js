/**
 * Tailwind / NativeWind theme.
 *
 * Colors are exposed as semantic tokens so components stay theme-agnostic.
 * Dark mode is driven by the `class` strategy — the ThemeContext toggles the
 * scheme imperatively via NativeWind's `colorScheme` API.
 *
 * @type {import('tailwindcss').Config}
 */
module.exports = {
  content: ['./App.tsx', './src/**/*.{js,jsx,ts,tsx}'],
  presets: [require('nativewind/preset')],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2563EB',
          light: '#3B82F6',
          dark: '#1D4ED8',
          soft: '#DBEAFE',
        },
        secondary: {
          DEFAULT: '#0EA5E9',
          soft: '#E0F2FE',
        },
        accent: {
          DEFAULT: '#10B981',
          soft: '#D1FAE5',
        },
        success: '#22C55E',
        warning: '#F59E0B',
        danger: '#EF4444',
        // Surfaces — light
        canvas: '#F8FAFC',
        surface: '#FFFFFF',
        'surface-alt': '#F1F5F9',
        // Surfaces — dark
        'canvas-dark': '#0B1120',
        'surface-dark': '#141C2E',
        'surface-dark-alt': '#1E293B',
        // Text
        ink: '#0F172A',
        'ink-muted': '#64748B',
        'ink-dark': '#F1F5F9',
        'ink-dark-muted': '#94A3B8',
        hairline: '#E2E8F0',
        'hairline-dark': '#243149',
      },
      borderRadius: {
        xl: '20px',
        '2xl': '28px',
        '3xl': '34px',
      },
      fontFamily: {
        sans: ['System'],
      },
    },
  },
  plugins: [],
};

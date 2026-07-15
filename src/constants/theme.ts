import type {Theme as NavigationTheme} from '@react-navigation/native';
import {darkColors, lightColors, ThemeColors} from './colors';
import {radius, spacing} from './spacing';
import {fontSize, fontWeight, typography} from './fonts';

export type ThemeName = 'light' | 'dark';

export interface AppTheme {
  name: ThemeName;
  dark: boolean;
  colors: ThemeColors;
  spacing: typeof spacing;
  radius: typeof radius;
  fontSize: typeof fontSize;
  fontWeight: typeof fontWeight;
  typography: typeof typography;
  /** Elevation presets tuned per scheme (shadows read differently in dark). */
  elevation: {
    card: object;
    floating: object;
  };
}

const makeElevation = (color: string, dark: boolean) => ({
  card: {
    shadowColor: color,
    shadowOffset: {width: 0, height: 6},
    shadowOpacity: dark ? 0.4 : 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  floating: {
    shadowColor: color,
    shadowOffset: {width: 0, height: 12},
    shadowOpacity: dark ? 0.5 : 0.16,
    shadowRadius: 24,
    elevation: 10,
  },
});

export const lightTheme: AppTheme = {
  name: 'light',
  dark: false,
  colors: lightColors,
  spacing,
  radius,
  fontSize,
  fontWeight,
  typography,
  elevation: makeElevation(lightColors.shadow, false),
};

export const darkTheme: AppTheme = {
  name: 'dark',
  dark: true,
  colors: darkColors,
  spacing,
  radius,
  fontSize,
  fontWeight,
  typography,
  elevation: makeElevation(darkColors.shadow, true),
};

/** Maps our theme onto React Navigation's expected theme shape. */
export const toNavigationTheme = (theme: AppTheme): NavigationTheme => ({
  dark: theme.dark,
  colors: {
    primary: theme.colors.primary,
    background: theme.colors.canvas,
    card: theme.colors.surface,
    text: theme.colors.text,
    border: theme.colors.border,
    notification: theme.colors.accent,
  },
  // React Navigation v7 requires a `fonts` map.
  fonts: {
    regular: {fontFamily: 'System', fontWeight: fontWeight.regular},
    medium: {fontFamily: 'System', fontWeight: fontWeight.medium},
    bold: {fontFamily: 'System', fontWeight: fontWeight.bold},
    heavy: {fontFamily: 'System', fontWeight: fontWeight.extrabold},
  },
});

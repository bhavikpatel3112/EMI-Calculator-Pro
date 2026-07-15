import React from 'react';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../context/ThemeContext';

interface IconProps {
  name: string;
  size?: number;
  /** Any color string. Defaults to the theme's primary text color. */
  color?: string;
}

/**
 * Thin wrapper over MaterialCommunityIcons that falls back to the theme text
 * color, so most call sites can omit `color` entirely.
 */
export const Icon: React.FC<IconProps> = ({name, size = 22, color}) => {
  const {theme} = useTheme();
  return (
    <MaterialCommunityIcons
      name={name}
      size={size}
      color={color ?? theme.colors.text}
    />
  );
};

import React from 'react';
import {Pressable, View, ViewStyle} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {useTheme} from '../context/ThemeContext';

interface AppCardProps {
  children: React.ReactNode;
  className?: string;
  style?: ViewStyle;
  /** Adds a soft drop shadow. */
  elevated?: boolean;
  onPress?: () => void;
  accessibilityLabel?: string;
}

/**
 * The base surface used everywhere: rounded, padded, theme-aware, optionally
 * elevated and optionally pressable (with a subtle scale on press).
 *
 * Note: `className` lives on the plain View/Pressable (which NativeWind maps to
 * styles); the outer Animated.View only carries the transform. Mixing className
 * onto an Animated wrapper is unreliable, so we keep them separate everywhere.
 */
export const AppCard: React.FC<AppCardProps> = ({
  children,
  className,
  style,
  elevated = true,
  onPress,
  accessibilityLabel,
}) => {
  const {theme} = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{scale: scale.value}],
  }));

  const base =
    'rounded-2xl bg-surface dark:bg-surface-dark p-5 border border-hairline dark:border-hairline-dark';
  const shadow = elevated ? theme.elevation.card : undefined;

  if (!onPress) {
    return (
      <View className={`${base} ${className ?? ''}`} style={[shadow, style]}>
        {children}
      </View>
    );
  }

  return (
    <Animated.View style={animatedStyle}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        onPress={onPress}
        onPressIn={() => {
          scale.value = withTiming(0.97, {duration: 120});
        }}
        onPressOut={() => {
          scale.value = withTiming(1, {duration: 160});
        }}
        className={`${base} ${className ?? ''}`}
        style={[shadow, style]}>
        {children}
      </Pressable>
    </Animated.View>
  );
};

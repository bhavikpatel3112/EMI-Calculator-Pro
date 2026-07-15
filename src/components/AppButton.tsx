import React from 'react';
import {ActivityIndicator, Pressable, Text, View} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {GradientView} from './GradientView';
import {palette} from '../constants/colors';

type Variant = 'primary' | 'secondary' | 'accent' | 'outline' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

interface AppButtonProps {
  label: string;
  onPress: () => void;
  variant?: Variant;
  size?: Size;
  icon?: string;
  iconPosition?: 'left' | 'right';
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  className?: string;
}

const gradients: Record<string, [string, string]> = {
  primary: [palette.primaryLight, palette.primaryDark],
  secondary: [palette.secondary, '#0284C7'],
  accent: [palette.accent, '#059669'],
  danger: [palette.danger, '#DC2626'],
};

const sizing: Record<Size, {pad: string; text: string; icon: number; min: number}> = {
  sm: {pad: 'px-4 py-2.5', text: 'text-sm', icon: 16, min: 40},
  md: {pad: 'px-5 py-3.5', text: 'text-base', icon: 18, min: 48},
  lg: {pad: 'px-6 py-4', text: 'text-lg', icon: 20, min: 56},
};

/**
 * Primary CTA button with an animated press scale. Gradient variants render a
 * GradientView behind the label; outline/ghost use borders and tinted text.
 */
export const AppButton: React.FC<AppButtonProps> = ({
  label,
  onPress,
  variant = 'primary',
  size = 'md',
  icon,
  iconPosition = 'left',
  loading = false,
  disabled = false,
  fullWidth = true,
  className,
}) => {
  const scale = useSharedValue(1);
  const s = sizing[size];
  const isGradient = variant in gradients;
  const inactive = disabled || loading;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{scale: scale.value}],
    opacity: inactive ? 0.6 : 1,
  }));

  const textColor =
    isGradient
      ? 'text-white'
      : variant === 'danger'
      ? 'text-danger'
      : variant === 'ghost'
      ? 'text-primary dark:text-primary-light'
      : 'text-primary dark:text-primary-light';

  const shellClasses =
    variant === 'outline'
      ? 'border-2 border-primary/40 dark:border-primary-light/40 bg-transparent'
      : variant === 'ghost'
      ? 'bg-primary-soft dark:bg-surface-dark-alt'
      : '';

  const iconTint = isGradient ? palette.white : palette.primary;

  const content = (
    <View
      className={`flex-row items-center justify-center gap-2 ${s.pad}`}
      style={{minHeight: s.min}}>
      {loading ? (
        <ActivityIndicator color={isGradient ? palette.white : palette.primary} />
      ) : (
        <>
          {icon && iconPosition === 'left' && (
            <MaterialCommunityIcons name={icon} size={s.icon} color={iconTint} />
          )}
          <Text className={`font-bold ${s.text} ${textColor}`}>{label}</Text>
          {icon && iconPosition === 'right' && (
            <MaterialCommunityIcons name={icon} size={s.icon} color={iconTint} />
          )}
        </>
      )}
    </View>
  );

  return (
    <Animated.View style={[animatedStyle, fullWidth ? undefined : {alignSelf: 'flex-start'}]}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{disabled: inactive, busy: loading}}
        disabled={inactive}
        onPress={onPress}
        onPressIn={() => {
          scale.value = withTiming(0.96, {duration: 110});
        }}
        onPressOut={() => {
          scale.value = withTiming(1, {duration: 160});
        }}
        className={`rounded-2xl overflow-hidden ${shellClasses} ${className ?? ''}`}>
        {isGradient ? (
          <GradientView colors={gradients[variant]} direction="horizontal">
            {content}
          </GradientView>
        ) : (
          content
        )}
      </Pressable>
    </Animated.View>
  );
};

import React, {useState} from 'react';
import {
  KeyboardTypeOptions,
  Text,
  TextInput,
  View,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {Icon} from './Icon';
import {useTheme} from '../context/ThemeContext';

interface AppInputProps {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  /** Leading adornment, e.g. a currency symbol. */
  prefix?: string;
  /** Trailing adornment, e.g. a unit. */
  suffix?: string;
  icon?: string;
  keyboardType?: KeyboardTypeOptions;
  error?: string;
  maxLength?: number;
}

/**
 * Labeled numeric-friendly input with an animated focus ring, optional
 * prefix/suffix adornments and inline validation messaging.
 */
export const AppInput: React.FC<AppInputProps> = ({
  label,
  value,
  onChangeText,
  placeholder,
  prefix,
  suffix,
  icon,
  keyboardType = 'numeric',
  error,
  maxLength,
}) => {
  const {theme} = useTheme();
  const [focused, setFocused] = useState(false);
  const focus = useSharedValue(0);

  // Capture plain color strings so the worklet never serializes the theme.
  const idleColor = theme.colors.border;
  const activeColor = theme.colors.primary;
  const dangerColor = theme.colors.danger;

  const ringStyle = useAnimatedStyle(() => ({
    borderWidth: 1.5,
    borderColor: error ? dangerColor : focus.value > 0.5 ? activeColor : idleColor,
  }));

  const setFocus = (next: boolean) => {
    setFocused(next);
    focus.value = withTiming(next ? 1 : 0, {duration: 160});
  };

  return (
    <View className="mb-4">
      <Text className="text-sm font-semibold text-ink-muted dark:text-ink-dark-muted mb-2">
        {label}
      </Text>

      <Animated.View
        style={ringStyle}
        className="flex-row items-center rounded-2xl bg-surface-alt dark:bg-surface-dark-alt px-4">
        {icon && (
          <View className="mr-2">
            <Icon
              name={icon}
              size={20}
              color={focused ? theme.colors.primary : theme.colors.textMuted}
            />
          </View>
        )}
        {prefix && (
          <Text className="text-lg font-bold text-ink dark:text-ink-dark mr-1">
            {prefix}
          </Text>
        )}

        <TextInput
          value={value}
          onChangeText={onChangeText}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.textMuted}
          keyboardType={keyboardType}
          maxLength={maxLength}
          accessibilityLabel={label}
          className="flex-1 py-4 text-lg font-bold text-ink dark:text-ink-dark"
        />

        {suffix && (
          <Text className="text-sm font-semibold text-ink-muted dark:text-ink-dark-muted ml-1">
            {suffix}
          </Text>
        )}
      </Animated.View>

      {error && (
        <View className="flex-row items-center mt-1.5">
          <Icon name="alert-circle" size={13} color={theme.colors.danger} />
          <Text className="text-xs font-medium text-danger ml-1">{error}</Text>
        </View>
      )}
    </View>
  );
};

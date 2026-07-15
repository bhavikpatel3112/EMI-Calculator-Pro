import React from 'react';
import {Pressable, Text, View} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../context/ThemeContext';

interface SettingsRowProps {
  icon: string;
  label: string;
  /** Right-aligned value text (e.g. current currency). */
  value?: string;
  caption?: string;
  onPress?: () => void;
  /** Custom right-hand element (overrides value + chevron). */
  right?: React.ReactNode;
  danger?: boolean;
  /** Accent for the icon chip; defaults to primary. */
  accent?: string;
}

/** A single tappable row inside a settings group. */
export const SettingsRow: React.FC<SettingsRowProps> = ({
  icon,
  label,
  value,
  caption,
  onPress,
  right,
  danger = false,
  accent,
}) => {
  const {theme} = useTheme();
  const tint = danger ? theme.colors.danger : accent ?? theme.colors.primary;

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      className="flex-row items-center px-4 py-3.5"
      style={{minHeight: 56}}>
      <View
        className="w-9 h-9 rounded-xl items-center justify-center mr-3"
        style={{backgroundColor: tint + '22'}}>
        <MaterialCommunityIcons name={icon} size={20} color={tint} />
      </View>

      <View className="flex-1">
        <Text
          className={`text-base font-semibold ${
            danger ? 'text-danger' : 'text-ink dark:text-ink-dark'
          }`}>
          {label}
        </Text>
        {caption && (
          <Text className="text-xs text-ink-muted dark:text-ink-dark-muted mt-0.5">
            {caption}
          </Text>
        )}
      </View>

      {right ? (
        right
      ) : (
        <View className="flex-row items-center">
          {value && (
            <Text className="text-sm font-semibold text-ink-muted dark:text-ink-dark-muted mr-1">
              {value}
            </Text>
          )}
          {onPress && (
            <MaterialCommunityIcons
              name="chevron-right"
              size={22}
              color={theme.colors.textMuted}
            />
          )}
        </View>
      )}
    </Pressable>
  );
};

import React from 'react';
import {Pressable, Text, View} from 'react-native';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  /** Optional trailing action label + handler (e.g. "Clear"). */
  actionLabel?: string;
  onAction?: () => void;
}

/** Section heading with an optional right-aligned text action. */
export const SectionTitle: React.FC<SectionTitleProps> = ({
  title,
  subtitle,
  actionLabel,
  onAction,
}) => (
  <View className="flex-row items-end justify-between mb-3 mt-1">
    <View className="flex-1">
      <Text className="text-lg font-bold text-ink dark:text-ink-dark">
        {title}
      </Text>
      {subtitle && (
        <Text className="text-xs text-ink-muted dark:text-ink-dark-muted mt-0.5">
          {subtitle}
        </Text>
      )}
    </View>
    {actionLabel && onAction && (
      <Pressable onPress={onAction} hitSlop={8} accessibilityRole="button">
        <Text className="text-sm font-semibold text-primary dark:text-primary-light">
          {actionLabel}
        </Text>
      </Pressable>
    )}
  </View>
);

import React from 'react';
import {Text, View} from 'react-native';
import {Icon} from './Icon';
import {useTheme} from '../context/ThemeContext';

interface EmptyStateProps {
  icon?: string;
  title: string;
  message?: string;
  className?: string;
}

/** Friendly placeholder for empty lists (history, favorites, etc.). */
export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = 'inbox-outline',
  title,
  message,
  className,
}) => {
  const {theme} = useTheme();
  return (
    <View className={`items-center justify-center py-12 px-6 ${className ?? ''}`}>
      <View className="w-20 h-20 rounded-full items-center justify-center bg-surface-alt dark:bg-surface-dark-alt mb-4">
        <Icon name={icon} size={36} color={theme.colors.textMuted} />
      </View>
      <Text className="text-base font-bold text-ink dark:text-ink-dark text-center">
        {title}
      </Text>
      {message && (
        <Text className="text-sm text-ink-muted dark:text-ink-dark-muted text-center mt-1.5 leading-5">
          {message}
        </Text>
      )}
    </View>
  );
};

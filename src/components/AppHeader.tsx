import React from 'react';
import {Pressable, Text, View} from 'react-native';
import {Icon} from './Icon';
import {HIT_SLOP} from '../constants/spacing';
import {useTheme} from '../context/ThemeContext';

interface AppHeaderProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  /** Optional element rendered on the right (e.g. an icon action). */
  right?: React.ReactNode;
  /** Large hero style for top-level screens. */
  large?: boolean;
}

/** Consistent screen header with optional back button and right action. */
export const AppHeader: React.FC<AppHeaderProps> = ({
  title,
  subtitle,
  onBack,
  right,
  large = false,
}) => {
  const {theme} = useTheme();

  return (
    <View className="flex-row items-center px-5 pt-2 pb-4">
      {onBack && (
        <Pressable
          onPress={onBack}
          hitSlop={HIT_SLOP}
          accessibilityRole="button"
          accessibilityLabel="Go back"
          className="w-10 h-10 rounded-full items-center justify-center bg-surface dark:bg-surface-dark-alt mr-3 border border-hairline dark:border-hairline-dark">
          <Icon name="chevron-left" size={26} color={theme.colors.text} />
        </Pressable>
      )}

      <View className="flex-1">
        <Text
          numberOfLines={1}
          className={`${
            large ? 'text-3xl' : 'text-2xl'
          } font-extrabold text-ink dark:text-ink-dark`}>
          {title}
        </Text>
        {subtitle && (
          <Text className="text-sm text-ink-muted dark:text-ink-dark-muted mt-0.5">
            {subtitle}
          </Text>
        )}
      </View>

      {right && <View className="ml-3">{right}</View>}
    </View>
  );
};

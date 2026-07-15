import React from 'react';
import {Text, View} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';

interface ResultCardProps {
  icon: string;
  label: string;
  value: string;
  /** Accent color for the icon chip and dot. */
  accent: string;
  caption?: string;
  className?: string;
}

/**
 * Compact stat tile used in grids on the Result screen (Principal, Interest,
 * Total Payable, etc.). Icon chip is tinted with a translucent accent.
 */
export const ResultCard: React.FC<ResultCardProps> = ({
  icon,
  label,
  value,
  accent,
  caption,
  className,
}) => (
  <View
    className={`rounded-2xl bg-surface dark:bg-surface-dark p-4 border border-hairline dark:border-hairline-dark ${
      className ?? ''
    }`}>
    <View
      className="w-10 h-10 rounded-xl items-center justify-center mb-3"
      style={{backgroundColor: accent + '22'}}>
      <MaterialCommunityIcons name={icon} size={20} color={accent} />
    </View>
    <Text
      className="text-xs font-semibold text-ink-muted dark:text-ink-dark-muted"
      numberOfLines={1}>
      {label}
    </Text>
    <Text
      className="text-lg font-extrabold text-ink dark:text-ink-dark mt-0.5"
      numberOfLines={1}
      adjustsFontSizeToFit>
      {value}
    </Text>
    {caption && (
      <Text className="text-xs text-ink-muted dark:text-ink-dark-muted mt-0.5">
        {caption}
      </Text>
    )}
  </View>
);

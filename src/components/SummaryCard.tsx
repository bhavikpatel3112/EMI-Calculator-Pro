import React from 'react';
import {Text, View} from 'react-native';
import {GradientView} from './GradientView';
import {palette} from '../constants/colors';

interface SummaryCardProps {
  label: string;
  /** Pre-formatted headline value (may be an AnimatedNumber node). */
  value: React.ReactNode;
  caption?: string;
  /** Right-hand slot, typically a ProgressRing. */
  right?: React.ReactNode;
  colors?: [string, string];
}

/**
 * The hero result card — a gradient face carrying the headline figure (Monthly
 * EMI) with an optional visual on the right (progress ring).
 */
export const SummaryCard: React.FC<SummaryCardProps> = ({
  label,
  value,
  caption,
  right,
  colors = [palette.primaryLight, palette.primaryDark],
}) => (
  <GradientView colors={colors} className="rounded-3xl p-6">
    <View className="flex-row items-center">
      <View className="flex-1">
        <Text className="text-white/80 text-sm font-semibold uppercase tracking-wide">
          {label}
        </Text>
        <View className="mt-1">
          {typeof value === 'string' ? (
            <Text className="text-white text-4xl font-extrabold">{value}</Text>
          ) : (
            value
          )}
        </View>
        {caption && (
          <Text className="text-white/75 text-sm mt-1.5">{caption}</Text>
        )}
      </View>
      {right && <View className="ml-4">{right}</View>}
    </View>
  </GradientView>
);

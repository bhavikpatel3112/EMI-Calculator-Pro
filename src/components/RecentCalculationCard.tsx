import React from 'react';
import {Pressable, Text, View} from 'react-native';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {getCurrency} from '../data/currencies';
import {getPresetById} from '../data/loanPresets';
import {formatCompact, formatCurrency, formatDate} from '../utils/formatter';
import {formatDuration} from '../utils/formatter';
import {useTheme} from '../context/ThemeContext';
import {HIT_SLOP} from '../constants/spacing';
import type {SavedCalculation} from '../types';

interface RecentCalculationCardProps {
  item: SavedCalculation;
  onPress: () => void;
  onToggleFavorite: () => void;
}

/** A saved calculation row for the History / recents list. */
export const RecentCalculationCard: React.FC<RecentCalculationCardProps> = ({
  item,
  onPress,
  onToggleFavorite,
}) => {
  const {theme} = useTheme();
  const currency = getCurrency(item.currencyCode);
  const preset = getPresetById(item.loanType);
  const accent = preset?.gradient[0] ?? theme.colors.primary;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      className="flex-row items-center rounded-2xl bg-surface dark:bg-surface-dark p-4 mb-3 border border-hairline dark:border-hairline-dark">
      <View
        className="w-11 h-11 rounded-xl items-center justify-center mr-3"
        style={{backgroundColor: accent + '22'}}>
        <MaterialCommunityIcons
          name={preset?.icon ?? 'calculator-variant'}
          size={22}
          color={accent}
        />
      </View>

      <View className="flex-1">
        <Text className="text-base font-bold text-ink dark:text-ink-dark">
          {formatCompact(item.input.principal, currency)} ·{' '}
          {item.input.annualRate}%
        </Text>
        <Text className="text-xs text-ink-muted dark:text-ink-dark-muted mt-0.5">
          {preset?.label ?? 'Custom loan'} · {formatDuration(item.result.months)}{' '}
          · {formatDate(item.createdAt)}
        </Text>
      </View>

      <View className="items-end mr-1">
        <Text className="text-xs text-ink-muted dark:text-ink-dark-muted">
          EMI
        </Text>
        <Text className="text-sm font-extrabold text-primary dark:text-primary-light">
          {formatCurrency(item.result.emi, currency)}
        </Text>
      </View>

      <Pressable
        onPress={onToggleFavorite}
        hitSlop={HIT_SLOP}
        accessibilityRole="button"
        accessibilityLabel={item.favorite ? 'Remove favorite' : 'Add favorite'}
        className="ml-1 p-1">
        <MaterialCommunityIcons
          name={item.favorite ? 'star' : 'star-outline'}
          size={22}
          color={item.favorite ? theme.colors.warning : theme.colors.textMuted}
        />
      </Pressable>
    </Pressable>
  );
};

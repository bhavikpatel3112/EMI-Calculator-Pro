import React, {useState} from 'react';
import {Text, View} from 'react-native';
import {AppButton} from './AppButton';
import {useCurrency} from '../hooks/useCurrency';
import {useTheme} from '../context/ThemeContext';
import type {AmortizationRow} from '../types';

interface AmortizationTableProps {
  rows: AmortizationRow[];
  /** Rows shown before "Show more" reveals the next batch. */
  pageSize?: number;
}

const HeaderCell: React.FC<{label: string; flex: number; align?: 'left' | 'right'}> = ({
  label,
  flex,
  align = 'right',
}) => (
  <Text
    style={{flex, textAlign: align}}
    className="text-[11px] font-bold uppercase text-ink-muted dark:text-ink-dark-muted tracking-wide">
    {label}
  </Text>
);

/**
 * Month-by-month schedule with incremental reveal. We grow the visible slice in
 * batches instead of nesting a virtualized list inside the screen's ScrollView.
 */
export const AmortizationTable: React.FC<AmortizationTableProps> = ({
  rows,
  pageSize = 12,
}) => {
  const {compact, format} = useCurrency();
  const {theme} = useTheme();
  const [visible, setVisible] = useState(pageSize);

  const shown = rows.slice(0, visible);
  const hasMore = visible < rows.length;

  return (
    <View>
      {/* Header */}
      <View className="flex-row px-3 pb-2">
        <HeaderCell label="Mo" flex={0.7} align="left" />
        <HeaderCell label="Principal" flex={1.2} />
        <HeaderCell label="Interest" flex={1.2} />
        <HeaderCell label="Balance" flex={1.2} />
      </View>

      <View className="rounded-2xl overflow-hidden border border-hairline dark:border-hairline-dark">
        {shown.map((row, index) => (
          <View
            key={row.month}
            className="flex-row px-3 py-3 items-center"
            style={{
              backgroundColor:
                index % 2 === 0
                  ? theme.colors.surface
                  : theme.colors.surfaceAlt,
            }}>
            <Text
              style={{flex: 0.7}}
              className="text-sm font-bold text-ink dark:text-ink-dark">
              {row.month}
            </Text>
            <Text
              style={{flex: 1.2, textAlign: 'right'}}
              className="text-sm text-ink dark:text-ink-dark">
              {compact(row.principalPaid)}
            </Text>
            <Text
              style={{flex: 1.2, textAlign: 'right'}}
              className="text-sm text-warning">
              {compact(row.interestPaid)}
            </Text>
            <Text
              style={{flex: 1.2, textAlign: 'right'}}
              className="text-sm font-semibold text-ink dark:text-ink-dark">
              {compact(row.balance)}
            </Text>
          </View>
        ))}
      </View>

      {hasMore && (
        <View className="mt-3">
          <AppButton
            label={`Show more (${rows.length - visible} left)`}
            variant="ghost"
            size="sm"
            icon="chevron-down"
            iconPosition="right"
            onPress={() => setVisible(v => Math.min(v + pageSize, rows.length))}
          />
        </View>
      )}

      <Text className="text-[11px] text-ink-muted dark:text-ink-dark-muted text-center mt-3">
        Full tenure: {rows.length} months · Total paid{' '}
        {format(rows.reduce((sum, r) => sum + r.emi, 0))}
      </Text>
    </View>
  );
};

import {useCallback, useMemo} from 'react';
import {useSettingsStore} from '../store/useSettingsStore';
import {getCurrency} from '../data/currencies';
import {
  formatCompact as fmtCompact,
  formatCurrency,
  formatNumber,
} from '../utils/formatter';

/**
 * Binds the currency formatters to the user's selected currency so screens can
 * just call `format(value)` without threading the currency around.
 */
export const useCurrency = () => {
  const currencyCode = useSettingsStore(state => state.currencyCode);
  const setCurrency = useSettingsStore(state => state.setCurrency);

  const currency = useMemo(() => getCurrency(currencyCode), [currencyCode]);

  const format = useCallback(
    (value: number, decimals = 0) =>
      formatCurrency(value, currency, {decimals}),
    [currency],
  );

  const compact = useCallback(
    (value: number) => fmtCompact(value, currency),
    [currency],
  );

  const number = useCallback(
    (value: number) => formatNumber(value, currency),
    [currency],
  );

  return {currency, currencyCode, setCurrency, format, compact, number};
};

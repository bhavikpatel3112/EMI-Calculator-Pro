import type {CurrencyOption} from '../types';

/** Groups the integer part using the Indian system (##,##,##,###). */
const groupIndian = (intPart: string): string => {
  if (intPart.length <= 3) {
    return intPart;
  }
  const last3 = intPart.slice(-3);
  const rest = intPart.slice(0, -3);
  return rest.replace(/\B(?=(\d{2})+(?!\d))/g, ',') + ',' + last3;
};

/** Groups the integer part in threes (###,###,###). */
const groupWestern = (intPart: string): string =>
  intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

interface FormatOptions {
  decimals?: number;
  withSymbol?: boolean;
}

/**
 * Formats a numeric amount for the given currency, honouring Indian vs western
 * digit grouping. Negative values keep their sign before the symbol.
 */
export const formatCurrency = (
  value: number,
  currency: CurrencyOption,
  options: FormatOptions = {},
): string => {
  const {decimals = 0, withSymbol = true} = options;
  const negative = value < 0;
  const abs = Math.abs(value);

  const fixed = abs.toFixed(decimals);
  const [intPart, decPart] = fixed.split('.');

  const grouped =
    currency.grouping === 'in' ? groupIndian(intPart) : groupWestern(intPart);

  const number = decPart ? `${grouped}.${decPart}` : grouped;
  const symbol = withSymbol ? currency.symbol : '';
  const sign = negative ? '-' : '';

  return `${sign}${symbol}${number}`;
};

/**
 * Compact currency for tight spaces (₹12.5L, $1.2M). Indian currencies use
 * lakh/crore, others use K/M/B.
 */
export const formatCompact = (
  value: number,
  currency: CurrencyOption,
): string => {
  const abs = Math.abs(value);
  const sign = value < 0 ? '-' : '';
  const s = currency.symbol;

  if (currency.grouping === 'in') {
    if (abs >= 1e7) return `${sign}${s}${round(abs / 1e7)}Cr`;
    if (abs >= 1e5) return `${sign}${s}${round(abs / 1e5)}L`;
    if (abs >= 1e3) return `${sign}${s}${round(abs / 1e3)}K`;
  } else {
    if (abs >= 1e9) return `${sign}${s}${round(abs / 1e9)}B`;
    if (abs >= 1e6) return `${sign}${s}${round(abs / 1e6)}M`;
    if (abs >= 1e3) return `${sign}${s}${round(abs / 1e3)}K`;
  }
  return `${sign}${s}${Math.round(abs)}`;
};

const round = (n: number): string => {
  const r = Math.round(n * 10) / 10;
  return Number.isInteger(r) ? String(r) : r.toFixed(1);
};

/** Plain grouped number (no currency symbol). */
export const formatNumber = (
  value: number,
  currency: CurrencyOption,
): string => formatCurrency(value, currency, {withSymbol: false});

/** Percentage with one decimal, e.g. "34.2%". */
export const formatPercent = (value: number, decimals = 1): string =>
  `${value.toFixed(decimals)}%`;

/** Turns a whole month count into a human phrase, e.g. "5 yr 6 mo". */
export const formatDuration = (months: number): string => {
  const y = Math.floor(months / 12);
  const m = months % 12;
  if (y === 0) return `${m} mo`;
  if (m === 0) return `${y} yr`;
  return `${y} yr ${m} mo`;
};

const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

/** Short, locale-agnostic date for saved-calculation cards (e.g. "05 Jul 2026"). */
export const formatDate = (timestamp: number): string => {
  const d = new Date(timestamp);
  const day = String(d.getDate()).padStart(2, '0');
  return `${day} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
};

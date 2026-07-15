import type {CurrencyOption} from '../types';

/** Supported display currencies. Grouping controls digit separators. */
export const currencies: CurrencyOption[] = [
  {code: 'INR', symbol: '₹', label: 'Indian Rupee', grouping: 'in'},
  {code: 'USD', symbol: '$', label: 'US Dollar', grouping: 'western'},
  {code: 'EUR', symbol: '€', label: 'Euro', grouping: 'western'},
  {code: 'GBP', symbol: '£', label: 'British Pound', grouping: 'western'},
  {code: 'AED', symbol: 'AED ', label: 'UAE Dirham', grouping: 'western'},
];

export const DEFAULT_CURRENCY_CODE = 'INR';

export const getCurrency = (code: string): CurrencyOption =>
  currencies.find(c => c.code === code) ?? currencies[0];

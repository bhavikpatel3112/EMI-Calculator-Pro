import type {LoanPreset} from '../types';

/**
 * Sample loan profiles. Selecting one prefills a typical market rate, amount
 * and tenure so the user can tweak from a sensible starting point.
 */
export const loanPresets: LoanPreset[] = [
  {
    id: 'home',
    label: 'Home Loan',
    icon: 'home-city',
    sampleRate: 8.5,
    sampleAmount: 3_500_000,
    sampleTenureMonths: 240,
    gradient: ['#2563EB', '#1D4ED8'],
    description: 'Long tenure, low rate',
  },
  {
    id: 'car',
    label: 'Car Loan',
    icon: 'car',
    sampleRate: 9.5,
    sampleAmount: 800_000,
    sampleTenureMonths: 84,
    gradient: ['#0EA5E9', '#0284C7'],
    description: 'Up to 7 years',
  },
  {
    id: 'personal',
    label: 'Personal Loan',
    icon: 'account-cash',
    sampleRate: 14,
    sampleAmount: 500_000,
    sampleTenureMonths: 48,
    gradient: ['#8B5CF6', '#6D28D9'],
    description: 'Quick, unsecured',
  },
  {
    id: 'education',
    label: 'Education Loan',
    icon: 'school',
    sampleRate: 10.5,
    sampleAmount: 1_200_000,
    sampleTenureMonths: 120,
    gradient: ['#10B981', '#059669'],
    description: 'Study now, pay later',
  },
  {
    id: 'business',
    label: 'Business Loan',
    icon: 'briefcase-variant',
    sampleRate: 12.5,
    sampleAmount: 2_000_000,
    sampleTenureMonths: 60,
    gradient: ['#F59E0B', '#D97706'],
    description: 'Fuel your growth',
  },
];

export const getPresetById = (
  id: LoanPreset['id'] | null,
): LoanPreset | undefined =>
  id ? loanPresets.find(preset => preset.id === id) : undefined;

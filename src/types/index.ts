/** Domain types shared across the app. */

export type LoanTypeId =
  | 'home'
  | 'car'
  | 'personal'
  | 'education'
  | 'business';

export interface LoanPreset {
  id: LoanTypeId;
  label: string;
  icon: string; // MaterialCommunityIcons name
  sampleRate: number; // annual %
  sampleAmount: number;
  sampleTenureMonths: number;
  gradient: [string, string];
  description: string;
}

export type TenureUnit = 'years' | 'months';

/** Raw, validated calculator input. */
export interface EMIInput {
  principal: number;
  annualRate: number;
  tenure: number;
  tenureUnit: TenureUnit;
}

/** Result of an EMI calculation. */
export interface EMIResult {
  emi: number;
  principal: number;
  totalInterest: number;
  totalPayable: number;
  months: number;
  /** Interest as a share of the total payable (0-100). */
  interestPercentage: number;
}

export interface AmortizationRow {
  month: number;
  emi: number;
  principalPaid: number;
  interestPaid: number;
  balance: number;
}

export interface YearlyBreakdown {
  year: number;
  principalPaid: number;
  interestPaid: number;
  totalPaid: number;
  balance: number;
}

export type ThemeMode = 'light' | 'dark' | 'system';

export interface CurrencyOption {
  code: string;
  symbol: string;
  label: string;
  /** 'in' uses the Indian grouping (lakh/crore), 'western' groups by 3. */
  grouping: 'in' | 'western';
}

export interface SavedCalculation {
  id: string;
  createdAt: number;
  loanType: LoanTypeId | null;
  input: EMIInput;
  result: EMIResult;
  currencyCode: string;
  favorite: boolean;
}

/* ------------------------------------------------------------------ */
/* Bonus calculators                                                   */
/* ------------------------------------------------------------------ */

export interface PrepaymentInput extends EMIInput {
  /** Extra amount paid towards principal every month. */
  monthlyExtra: number;
  /** One-time lump sum applied after `lumpSumMonth` months. */
  lumpSum: number;
  lumpSumMonth: number;
}

export interface PrepaymentResult {
  originalMonths: number;
  newMonths: number;
  monthsSaved: number;
  originalInterest: number;
  newInterest: number;
  interestSaved: number;
}

export interface EligibilityInput {
  monthlyIncome: number;
  existingEmi: number;
  annualRate: number;
  tenureMonths: number;
  /** Fixed obligation to income ratio (0-1). Defaults to 0.5. */
  foir: number;
}

export interface EligibilityResult {
  maxEmi: number;
  eligibleAmount: number;
  totalPayable: number;
}

export interface ProcessingFeeInput {
  principal: number;
  feePercent: number;
  gstPercent: number;
}

export interface ProcessingFeeResult {
  fee: number;
  gst: number;
  total: number;
  netDisbursed: number;
}

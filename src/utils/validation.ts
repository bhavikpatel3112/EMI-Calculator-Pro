import type {TenureUnit} from '../types';

export interface RawEMIInput {
  amount: string;
  rate: string;
  tenure: string;
  tenureUnit: TenureUnit;
}

export interface EMIInputErrors {
  amount?: string;
  rate?: string;
  tenure?: string;
}

/** Parses a user-typed number, tolerating grouping commas and spaces. */
export const parseAmount = (raw: string): number => {
  const cleaned = raw.replace(/[^0-9.]/g, '');
  const value = Number.parseFloat(cleaned);
  return Number.isFinite(value) ? value : NaN;
};

/** Reasonable upper bounds keep the maths (and UI) sane. */
const LIMITS = {
  maxAmount: 1_000_000_000, // 100 Cr
  maxRate: 100,
  maxYears: 40,
  maxMonths: 480,
};

/**
 * Validates the home-screen form. Returns an errors object; empty means valid.
 * Rules: values must be present, positive and within sane bounds.
 */
export const validateEMIInput = (input: RawEMIInput): EMIInputErrors => {
  const errors: EMIInputErrors = {};

  const amount = parseAmount(input.amount);
  if (!input.amount.trim()) {
    errors.amount = 'Enter a loan amount';
  } else if (Number.isNaN(amount) || amount <= 0) {
    errors.amount = 'Amount must be greater than 0';
  } else if (amount > LIMITS.maxAmount) {
    errors.amount = 'Amount is too large';
  }

  const rate = parseAmount(input.rate);
  if (!input.rate.trim()) {
    errors.rate = 'Enter an interest rate';
  } else if (Number.isNaN(rate) || rate <= 0) {
    errors.rate = 'Rate must be greater than 0';
  } else if (rate > LIMITS.maxRate) {
    errors.rate = 'Rate looks too high';
  }

  const tenure = parseAmount(input.tenure);
  const maxTenure =
    input.tenureUnit === 'years' ? LIMITS.maxYears : LIMITS.maxMonths;
  if (!input.tenure.trim()) {
    errors.tenure = 'Enter a tenure';
  } else if (Number.isNaN(tenure) || tenure <= 0) {
    errors.tenure = 'Tenure must be greater than 0';
  } else if (tenure > maxTenure) {
    errors.tenure = `Max ${maxTenure} ${input.tenureUnit}`;
  }

  return errors;
};

export const isValid = (errors: EMIInputErrors): boolean =>
  Object.keys(errors).length === 0;

import {useMemo} from 'react';
import type {AmortizationRow, EMIInput, EMIResult, YearlyBreakdown} from '../types';
import {
  calculateEMI,
  generateAmortization,
  generateYearlyBreakdown,
} from '../utils/emiCalculator';

export interface EMICalculation {
  result: EMIResult;
  schedule: AmortizationRow[];
  yearly: YearlyBreakdown[];
}

/**
 * Memoized EMI calculation. The (potentially large) amortization schedule is
 * only recomputed when the input actually changes.
 */
export const useEMICalculator = (input: EMIInput | null): EMICalculation | null =>
  useMemo(() => {
    if (!input) {
      return null;
    }
    return {
      result: calculateEMI(input),
      schedule: generateAmortization(input),
      yearly: generateYearlyBreakdown(input),
    };
  }, [input]);

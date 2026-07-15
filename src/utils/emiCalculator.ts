import type {
  AmortizationRow,
  EligibilityInput,
  EligibilityResult,
  EMIInput,
  EMIResult,
  PrepaymentInput,
  PrepaymentResult,
  ProcessingFeeInput,
  ProcessingFeeResult,
  YearlyBreakdown,
} from '../types';

/** Rounds to 2 decimals without floating point drift. */
export const round2 = (value: number): number =>
  Math.round((value + Number.EPSILON) * 100) / 100;

/** Converts a tenure expressed in years or months to a whole month count. */
export const toMonths = (tenure: number, unit: EMIInput['tenureUnit']): number =>
  unit === 'years' ? Math.round(tenure * 12) : Math.round(tenure);

/** Monthly interest rate as a decimal fraction. */
const monthlyRate = (annualRate: number): number => annualRate / 12 / 100;

/**
 * Standard reducing-balance EMI.
 *
 *        P × R × (1 + R)^N
 * EMI = ---------------------
 *        (1 + R)^N − 1
 *
 * where R is the monthly rate and N the number of months. When the rate is
 * zero the loan is simply split evenly across the tenure.
 */
export const calculateEMI = (input: EMIInput): EMIResult => {
  const principal = input.principal;
  const months = toMonths(input.tenure, input.tenureUnit);
  const r = monthlyRate(input.annualRate);

  if (principal <= 0 || months <= 0) {
    return {
      emi: 0,
      principal: round2(principal),
      totalInterest: 0,
      totalPayable: round2(principal),
      months,
      interestPercentage: 0,
    };
  }

  let emi: number;
  if (r === 0) {
    emi = principal / months;
  } else {
    const factor = Math.pow(1 + r, months);
    emi = (principal * r * factor) / (factor - 1);
  }

  const totalPayable = emi * months;
  const totalInterest = totalPayable - principal;
  const interestPercentage =
    totalPayable > 0 ? (totalInterest / totalPayable) * 100 : 0;

  return {
    emi: round2(emi),
    principal: round2(principal),
    totalInterest: round2(totalInterest),
    totalPayable: round2(totalPayable),
    months,
    interestPercentage: round2(interestPercentage),
  };
};

/**
 * Month-by-month amortization schedule. The final instalment is trimmed so the
 * closing balance lands exactly at zero (absorbing rounding drift).
 */
export const generateAmortization = (input: EMIInput): AmortizationRow[] => {
  const {emi, months} = calculateEMI(input);
  const r = monthlyRate(input.annualRate);
  const rows: AmortizationRow[] = [];

  let balance = input.principal;

  for (let month = 1; month <= months; month += 1) {
    const interestPaid = balance * r;
    let principalPaid = emi - interestPaid;

    // Last row: clear whatever remains.
    if (month === months || principalPaid > balance) {
      principalPaid = balance;
    }

    balance = Math.max(0, balance - principalPaid);

    rows.push({
      month,
      emi: round2(principalPaid + interestPaid),
      principalPaid: round2(principalPaid),
      interestPaid: round2(interestPaid),
      balance: round2(balance),
    });

    if (balance <= 0) {
      break;
    }
  }

  return rows;
};

/** Rolls the monthly schedule up into yearly buckets for the yearly graph. */
export const generateYearlyBreakdown = (
  input: EMIInput,
): YearlyBreakdown[] => {
  const schedule = generateAmortization(input);
  const years: YearlyBreakdown[] = [];

  schedule.forEach((row, index) => {
    const yearIndex = Math.floor(index / 12);
    if (!years[yearIndex]) {
      years[yearIndex] = {
        year: yearIndex + 1,
        principalPaid: 0,
        interestPaid: 0,
        totalPaid: 0,
        balance: 0,
      };
    }
    const bucket = years[yearIndex];
    bucket.principalPaid += row.principalPaid;
    bucket.interestPaid += row.interestPaid;
    bucket.totalPaid += row.emi;
    bucket.balance = row.balance;
  });

  return years.map(y => ({
    year: y.year,
    principalPaid: round2(y.principalPaid),
    interestPaid: round2(y.interestPaid),
    totalPaid: round2(y.totalPaid),
    balance: round2(y.balance),
  }));
};

/**
 * Prepayment impact. Simulates the loan twice — once as scheduled and once
 * while applying extra monthly payments plus an optional lump sum — and reports
 * the tenure and interest saved.
 */
export const calculatePrepayment = (
  input: PrepaymentInput,
): PrepaymentResult => {
  const base = calculateEMI(input);
  const r = monthlyRate(input.annualRate);
  const emi = base.emi;

  let balance = input.principal;
  let interestAccrued = 0;
  let month = 0;
  const safetyCap = base.months * 2 + 12; // guard against pathological inputs

  while (balance > 0 && month < safetyCap) {
    month += 1;
    const interest = balance * r;
    interestAccrued += interest;

    let principalPaid = emi - interest + input.monthlyExtra;
    if (month === input.lumpSumMonth) {
      principalPaid += input.lumpSum;
    }
    if (principalPaid > balance) {
      principalPaid = balance;
    }
    balance = Math.max(0, balance - principalPaid);
  }

  const newInterest = round2(interestAccrued);

  return {
    originalMonths: base.months,
    newMonths: month,
    monthsSaved: Math.max(0, base.months - month),
    originalInterest: base.totalInterest,
    newInterest,
    interestSaved: round2(Math.max(0, base.totalInterest - newInterest)),
  };
};

/**
 * Loan eligibility. Available EMI is derived from income using the FOIR, then
 * the EMI formula is inverted to back out the maximum principal:
 *
 *        EMI × ((1 + R)^N − 1)
 * P = ---------------------------
 *          R × (1 + R)^N
 */
export const calculateEligibility = (
  input: EligibilityInput,
): EligibilityResult => {
  const maxEmi = Math.max(
    0,
    input.monthlyIncome * input.foir - input.existingEmi,
  );
  const r = monthlyRate(input.annualRate);
  const n = input.tenureMonths;

  if (maxEmi <= 0 || n <= 0) {
    return {maxEmi: round2(maxEmi), eligibleAmount: 0, totalPayable: 0};
  }

  let eligibleAmount: number;
  if (r === 0) {
    eligibleAmount = maxEmi * n;
  } else {
    const factor = Math.pow(1 + r, n);
    eligibleAmount = (maxEmi * (factor - 1)) / (r * factor);
  }

  return {
    maxEmi: round2(maxEmi),
    eligibleAmount: round2(eligibleAmount),
    totalPayable: round2(maxEmi * n),
  };
};

/** Processing fee plus GST, and the net amount disbursed to the borrower. */
export const calculateProcessingFee = (
  input: ProcessingFeeInput,
): ProcessingFeeResult => {
  const fee = (input.principal * input.feePercent) / 100;
  const gst = (fee * input.gstPercent) / 100;
  const total = fee + gst;
  return {
    fee: round2(fee),
    gst: round2(gst),
    total: round2(total),
    netDisbursed: round2(input.principal - total),
  };
};

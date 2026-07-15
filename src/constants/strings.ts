/**
 * Centralised copy. Keeping strings here keeps screens tidy and makes a future
 * localisation pass trivial (swap this module for a keyed lookup).
 */
export const strings = {
  appName: 'EMI Calculator Pro',
  tagline: 'Calculate your loan EMI instantly',
  version: '1.0.0',
  developer: 'Bhavik',

  home: {
    presetsTitle: 'Loan Type',
    presetsSubtitle: 'Pick one to prefill a typical rate',
    inputTitle: 'Loan Details',
    loanAmount: 'Loan Amount',
    interestRate: 'Interest Rate (per annum)',
    tenure: 'Loan Tenure',
    years: 'Years',
    months: 'Months',
    calculate: 'Calculate EMI',
    recentTitle: 'Recent Calculations',
    recentEmpty: 'Your recent calculations will appear here.',
  },

  result: {
    title: 'EMI Breakdown',
    monthlyEmi: 'Monthly EMI',
    principal: 'Principal Amount',
    interest: 'Total Interest',
    totalPayable: 'Total Payable',
    interestShare: 'Interest Share',
    breakup: 'Payment Breakup',
    schedule: 'Amortization Schedule',
    viewSchedule: 'View full schedule',
    hideSchedule: 'Hide schedule',
    share: 'Share',
    copy: 'Copy',
    save: 'Save',
    saved: 'Saved',
    copied: 'Result copied to clipboard',
  },

  settings: {
    title: 'Settings',
    appearance: 'Appearance',
    theme: 'Theme',
    preferences: 'Preferences',
    currency: 'Currency',
    language: 'Language',
    tools: 'Calculators',
    data: 'Data',
    resetCalculator: 'Reset Calculator',
    resetHint: 'Clear inputs and saved calculations',
    about: 'About',
    privacy: 'Privacy Policy',
    light: 'Light',
    dark: 'Dark',
    system: 'System',
  },

  tools: {
    title: 'Calculators',
    subtitle: 'Plan smarter with these tools',
    prepayment: 'Prepayment',
    prepaymentDesc: 'See interest saved by paying extra',
    eligibility: 'Loan Eligibility',
    eligibilityDesc: 'Estimate how much you can borrow',
    processingFee: 'Processing Fee',
    processingFeeDesc: 'Fee + GST on your loan',
    comparison: 'Compare Loans',
    comparisonDesc: 'Put two loans side by side',
  },

  about: {
    title: 'About',
    description:
      'EMI Calculator Pro helps you plan loans with instant, accurate ' +
      'calculations — completely offline and private.',
    madeWith: 'Made with React Native',
    libraries: 'Open Source Libraries',
  },

  privacy: {
    title: 'Privacy Policy',
    intro: 'EMI Calculator Pro is designed with user privacy in mind.',
    points: [
      'All calculations are performed entirely on your device.',
      'No loan information is transmitted over the internet.',
      'No personal information is collected.',
      'No analytics or tracking services are integrated.',
      'The application works completely offline.',
      'User preferences such as theme and currency are stored locally using AsyncStorage.',
      'The application does not require account creation.',
      'No sensitive permissions are requested.',
      'Your financial calculations remain private and never leave your device.',
    ],
  },

  onboarding: [
    {
      title: 'Plan Every Loan',
      description:
        'Home, car, personal, education or business — get your EMI in a tap.',
      icon: 'chart-donut',
    },
    {
      title: 'See the Full Picture',
      description:
        'Interactive charts and a month-by-month amortization schedule.',
      icon: 'chart-timeline-variant',
    },
    {
      title: 'Private & Offline',
      description:
        'Everything stays on your device. No account, no internet, no tracking.',
      icon: 'shield-lock',
    },
  ],

  common: {
    getStarted: 'Get Started',
    next: 'Next',
    skip: 'Skip',
    cancel: 'Cancel',
    confirm: 'Confirm',
    reset: 'Reset',
    calculate: 'Calculate',
    close: 'Close',
  },
} as const;

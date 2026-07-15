import React, {useMemo, useState} from 'react';
import {ScrollView, Text, View} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {
  AppCard,
  AppHeader,
  AppInput,
  ScreenContainer,
  SectionTitle,
} from '../components';
import {FadeInView} from '../components/FadeInView';
import {Icon} from '../components/Icon';
import {useCurrency} from '../hooks/useCurrency';
import {useTheme} from '../context/ThemeContext';
import {calculateEMI} from '../utils/emiCalculator';
import {parseAmount} from '../utils/validation';
import type {EMIResult} from '../types';
import type {RootStackParamList} from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Comparison'>;

const num = (v: string): number => {
  const n = parseAmount(v);
  return Number.isFinite(n) ? n : 0;
};

interface LoanFormState {
  amount: string;
  rate: string;
  years: string;
}

/** Two-loan side-by-side comparison, highlighting the cheaper option. */
export const ComparisonScreen: React.FC<Props> = ({navigation}) => {
  const {theme} = useTheme();
  const {currency, format} = useCurrency();

  const [loanA, setLoanA] = useState<LoanFormState>({
    amount: '2000000',
    rate: '8.5',
    years: '20',
  });
  const [loanB, setLoanB] = useState<LoanFormState>({
    amount: '2000000',
    rate: '9.5',
    years: '15',
  });

  const resultA = useMemo(() => compute(loanA), [loanA]);
  const resultB = useMemo(() => compute(loanB), [loanB]);

  // The better loan pays less overall (guard equal / zero states).
  const better: 'A' | 'B' | null =
    resultA.totalPayable === resultB.totalPayable
      ? null
      : resultA.totalPayable < resultB.totalPayable
      ? 'A'
      : 'B';

  const saving = Math.abs(resultA.totalPayable - resultB.totalPayable);

  return (
    <ScreenContainer edges={['top', 'bottom']}>
      <AppHeader
        title="Compare Loans"
        subtitle="Put two offers side by side"
        onBack={() => navigation.goBack()}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{paddingHorizontal: 20, paddingBottom: 32}}>
        {/* Inputs */}
        <View className="flex-row gap-3">
          <View className="flex-1">
            <LoanForm
              title="Loan A"
              accent={theme.colors.primary}
              state={loanA}
              onChange={setLoanA}
              symbol={currency.symbol}
            />
          </View>
          <View className="flex-1">
            <LoanForm
              title="Loan B"
              accent={theme.colors.secondary}
              state={loanB}
              onChange={setLoanB}
              symbol={currency.symbol}
            />
          </View>
        </View>

        {/* Verdict */}
        {better && saving > 0 && (
          <FadeInView delay={40} className="mt-4">
            <View className="flex-row items-center rounded-2xl bg-accent-soft dark:bg-surface-dark-alt p-4">
              <Icon name="trophy" size={22} color={theme.colors.accent} />
              <Text className="flex-1 text-sm font-semibold text-ink dark:text-ink-dark ml-3">
                Loan {better} saves you {format(saving)} overall
              </Text>
            </View>
          </FadeInView>
        )}

        {/* Comparison table */}
        <FadeInView delay={90} className="mt-4">
          <AppCard>
            <SectionTitle title="Breakdown" />
            <CompareRow
              label="Monthly EMI"
              a={format(resultA.emi)}
              b={format(resultB.emi)}
              winner={pickLower(resultA.emi, resultB.emi)}
            />
            <CompareRow
              label="Total Interest"
              a={format(resultA.totalInterest)}
              b={format(resultB.totalInterest)}
              winner={pickLower(resultA.totalInterest, resultB.totalInterest)}
            />
            <CompareRow
              label="Total Payable"
              a={format(resultA.totalPayable)}
              b={format(resultB.totalPayable)}
              winner={pickLower(resultA.totalPayable, resultB.totalPayable)}
              emphasize
            />
          </AppCard>
        </FadeInView>
      </ScrollView>
    </ScreenContainer>
  );
};

const compute = (form: LoanFormState): EMIResult =>
  calculateEMI({
    principal: num(form.amount),
    annualRate: num(form.rate),
    tenure: num(form.years),
    tenureUnit: 'years',
  });

const pickLower = (a: number, b: number): 'A' | 'B' | null =>
  a === b ? null : a < b ? 'A' : 'B';

const LoanForm: React.FC<{
  title: string;
  accent: string;
  state: LoanFormState;
  onChange: (next: LoanFormState) => void;
  symbol: string;
}> = ({title, accent, state, onChange, symbol}) => (
  <AppCard className="p-4">
    <View className="flex-row items-center mb-2">
      <View className="w-3 h-3 rounded-full mr-2" style={{backgroundColor: accent}} />
      <Text className="text-base font-bold text-ink dark:text-ink-dark">
        {title}
      </Text>
    </View>
    <AppInput label="Amount" value={state.amount} onChangeText={t => onChange({...state, amount: t})} prefix={symbol} />
    <AppInput label="Rate" value={state.rate} onChangeText={t => onChange({...state, rate: t})} suffix="%" />
    <AppInput label="Years" value={state.years} onChangeText={t => onChange({...state, years: t})} />
  </AppCard>
);

const CompareRow: React.FC<{
  label: string;
  a: string;
  b: string;
  winner: 'A' | 'B' | null;
  emphasize?: boolean;
}> = ({label, a, b, winner, emphasize = false}) => {
  const {theme} = useTheme();
  const winColor = theme.colors.accent;
  return (
    <View className="py-3 border-b border-hairline dark:border-hairline-dark">
      <Text className="text-xs font-semibold text-ink-muted dark:text-ink-dark-muted mb-1.5 text-center">
        {label}
      </Text>
      <View className="flex-row">
        <Text
          style={winner === 'A' ? {color: winColor} : undefined}
          className={`flex-1 text-center ${
            emphasize ? 'text-base font-extrabold' : 'text-sm font-bold'
          } text-ink dark:text-ink-dark`}>
          {a}
        </Text>
        <View className="w-px bg-hairline dark:bg-hairline-dark" />
        <Text
          style={winner === 'B' ? {color: winColor} : undefined}
          className={`flex-1 text-center ${
            emphasize ? 'text-base font-extrabold' : 'text-sm font-bold'
          } text-ink dark:text-ink-dark`}>
          {b}
        </Text>
      </View>
    </View>
  );
};

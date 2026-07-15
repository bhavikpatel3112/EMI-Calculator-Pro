import React, {useMemo, useState} from 'react';
import {ScrollView, Text, View} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {
  AppCard,
  AppHeader,
  AppInput,
  ResultCard,
  ScreenContainer,
  SectionTitle,
  SummaryCard,
} from '../components';
import {FadeInView} from '../components/FadeInView';
import {useCurrency} from '../hooks/useCurrency';
import {useTheme} from '../context/ThemeContext';
import {calculatePrepayment} from '../utils/emiCalculator';
import {parseAmount} from '../utils/validation';
import {formatDuration} from '../utils/formatter';
import {palette} from '../constants/colors';
import type {RootStackParamList} from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Prepayment'>;

const num = (v: string): number => {
  const n = parseAmount(v);
  return Number.isFinite(n) ? n : 0;
};

/** Shows tenure & interest saved when paying extra towards principal. */
export const PrepaymentScreen: React.FC<Props> = ({route, navigation}) => {
  const {theme} = useTheme();
  const {currency, format} = useCurrency();
  const prefill = route.params?.input;

  const [amount, setAmount] = useState(
    prefill ? String(prefill.principal) : '2500000',
  );
  const [rate, setRate] = useState(prefill ? String(prefill.annualRate) : '9');
  const [years, setYears] = useState(
    prefill
      ? String(
          prefill.tenureUnit === 'years'
            ? prefill.tenure
            : Math.round(prefill.tenure / 12),
        )
      : '20',
  );
  const [monthlyExtra, setMonthlyExtra] = useState('5000');
  const [lumpSum, setLumpSum] = useState('0');
  const [lumpSumMonth, setLumpSumMonth] = useState('12');

  const result = useMemo(
    () =>
      calculatePrepayment({
        principal: num(amount),
        annualRate: num(rate),
        tenure: num(years),
        tenureUnit: 'years',
        monthlyExtra: num(monthlyExtra),
        lumpSum: num(lumpSum),
        lumpSumMonth: num(lumpSumMonth),
      }),
    [amount, rate, years, monthlyExtra, lumpSum, lumpSumMonth],
  );

  return (
    <ScreenContainer edges={['top', 'bottom']}>
      <AppHeader
        title="Prepayment"
        subtitle="Pay extra, finish sooner"
        onBack={() => navigation.goBack()}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{paddingHorizontal: 20, paddingBottom: 32}}>
        <FadeInView delay={40}>
          <AppCard>
            <SectionTitle title="Loan" />
            <AppInput label="Loan Amount" value={amount} onChangeText={setAmount} prefix={currency.symbol} icon="cash-multiple" />
            <AppInput label="Interest Rate" value={rate} onChangeText={setRate} suffix="% p.a." icon="percent" />
            <AppInput label="Tenure (years)" value={years} onChangeText={setYears} icon="calendar-range" />
          </AppCard>
        </FadeInView>

        <FadeInView delay={110} className="mt-4">
          <AppCard>
            <SectionTitle title="Prepayment" />
            <AppInput label="Extra Every Month" value={monthlyExtra} onChangeText={setMonthlyExtra} prefix={currency.symbol} icon="calendar-plus" />
            <AppInput label="One-time Lump Sum" value={lumpSum} onChangeText={setLumpSum} prefix={currency.symbol} icon="cash-plus" />
            <AppInput label="Lump Sum after (months)" value={lumpSumMonth} onChangeText={setLumpSumMonth} icon="clock-outline" />
          </AppCard>
        </FadeInView>

        <FadeInView delay={180} className="mt-4">
          <SummaryCard
            label="Interest Saved"
            colors={[palette.accent, '#059669']}
            value={format(result.interestSaved)}
            caption={`New tenure ${formatDuration(result.newMonths)} · was ${formatDuration(result.originalMonths)}`}
          />
          <View className="flex-row gap-3 mt-4">
            <ResultCard
              className="flex-1"
              icon="calendar-check"
              label="Months Saved"
              value={`${result.monthsSaved}`}
              caption={formatDuration(result.monthsSaved)}
              accent={theme.colors.primary}
            />
            <ResultCard
              className="flex-1"
              icon="trending-down"
              label="New Interest"
              value={format(result.newInterest)}
              accent={theme.colors.warning}
            />
          </View>
          <Text className="text-xs text-ink-muted dark:text-ink-dark-muted text-center mt-4 leading-5">
            Original total interest {format(result.originalInterest)} · paying
            extra reduces both your tenure and total interest.
          </Text>
        </FadeInView>
      </ScrollView>
    </ScreenContainer>
  );
};

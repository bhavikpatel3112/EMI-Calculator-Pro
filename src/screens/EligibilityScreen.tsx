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
  Slider,
  SummaryCard,
} from '../components';
import {FadeInView} from '../components/FadeInView';
import {useCurrency} from '../hooks/useCurrency';
import {useTheme} from '../context/ThemeContext';
import {calculateEligibility} from '../utils/emiCalculator';
import {parseAmount} from '../utils/validation';
import {palette} from '../constants/colors';
import type {RootStackParamList} from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Eligibility'>;

const num = (v: string): number => {
  const n = parseAmount(v);
  return Number.isFinite(n) ? n : 0;
};

/** Estimates the maximum loan a user can service, using the FOIR method. */
export const EligibilityScreen: React.FC<Props> = ({navigation}) => {
  const {theme} = useTheme();
  const {currency, format} = useCurrency();

  const [income, setIncome] = useState('80000');
  const [existingEmi, setExistingEmi] = useState('0');
  const [rate, setRate] = useState('9');
  const [years, setYears] = useState('20');
  const [foir, setFoir] = useState(50);

  const result = useMemo(
    () =>
      calculateEligibility({
        monthlyIncome: num(income),
        existingEmi: num(existingEmi),
        annualRate: num(rate),
        tenureMonths: num(years) * 12,
        foir: foir / 100,
      }),
    [income, existingEmi, rate, years, foir],
  );

  return (
    <ScreenContainer edges={['top', 'bottom']}>
      <AppHeader
        title="Loan Eligibility"
        subtitle="How much can you borrow?"
        onBack={() => navigation.goBack()}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{paddingHorizontal: 20, paddingBottom: 32}}>
        <FadeInView delay={40}>
          <AppCard>
            <SectionTitle title="Your Finances" />
            <AppInput label="Monthly Income" value={income} onChangeText={setIncome} prefix={currency.symbol} icon="cash" />
            <AppInput label="Existing EMIs" value={existingEmi} onChangeText={setExistingEmi} prefix={currency.symbol} icon="credit-card-outline" />
            <AppInput label="Interest Rate" value={rate} onChangeText={setRate} suffix="% p.a." icon="percent" />
            <AppInput label="Tenure (years)" value={years} onChangeText={setYears} icon="calendar-range" />
            <Slider
              label="FOIR (obligation ratio)"
              min={30}
              max={70}
              step={5}
              value={foir}
              onChange={setFoir}
              formatValue={v => `${v}%`}
            />
          </AppCard>
        </FadeInView>

        <FadeInView delay={120} className="mt-4">
          <SummaryCard
            label="Eligible Loan Amount"
            colors={[palette.primaryLight, palette.primaryDark]}
            value={format(result.eligibleAmount)}
            caption={`Max affordable EMI ${format(result.maxEmi)} / month`}
          />
          <View className="flex-row gap-3 mt-4">
            <ResultCard
              className="flex-1"
              icon="wallet"
              label="Max EMI"
              value={format(result.maxEmi)}
              accent={theme.colors.accent}
            />
            <ResultCard
              className="flex-1"
              icon="cash-multiple"
              label="Total Payable"
              value={format(result.totalPayable)}
              accent={theme.colors.secondary}
            />
          </View>
          <Text className="text-xs text-ink-muted dark:text-ink-dark-muted text-center mt-4 leading-5">
            FOIR is the share of income lenders allow towards all EMIs. This is
            an estimate — actual eligibility varies by lender.
          </Text>
        </FadeInView>
      </ScrollView>
    </ScreenContainer>
  );
};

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
import {calculateProcessingFee} from '../utils/emiCalculator';
import {parseAmount} from '../utils/validation';
import {palette} from '../constants/colors';
import type {RootStackParamList} from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'ProcessingFee'>;

const num = (v: string): number => {
  const n = parseAmount(v);
  return Number.isFinite(n) ? n : 0;
};

/** Processing fee + GST on a loan, and the net amount actually disbursed. */
export const ProcessingFeeScreen: React.FC<Props> = ({route, navigation}) => {
  const {theme} = useTheme();
  const {currency, format} = useCurrency();

  const [amount, setAmount] = useState(
    route.params?.principal ? String(route.params.principal) : '1000000',
  );
  const [feePercent, setFeePercent] = useState('1');
  const [gstPercent, setGstPercent] = useState('18');

  const result = useMemo(
    () =>
      calculateProcessingFee({
        principal: num(amount),
        feePercent: num(feePercent),
        gstPercent: num(gstPercent),
      }),
    [amount, feePercent, gstPercent],
  );

  return (
    <ScreenContainer edges={['top', 'bottom']}>
      <AppHeader
        title="Processing Fee"
        subtitle="Fee + GST on your loan"
        onBack={() => navigation.goBack()}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{paddingHorizontal: 20, paddingBottom: 32}}>
        <FadeInView delay={40}>
          <AppCard>
            <SectionTitle title="Details" />
            <AppInput label="Loan Amount" value={amount} onChangeText={setAmount} prefix={currency.symbol} icon="cash-multiple" />
            <AppInput label="Processing Fee" value={feePercent} onChangeText={setFeePercent} suffix="%" icon="percent" />
            <AppInput label="GST on Fee" value={gstPercent} onChangeText={setGstPercent} suffix="%" icon="receipt" />
          </AppCard>
        </FadeInView>

        <FadeInView delay={120} className="mt-4">
          <SummaryCard
            label="Total Processing Cost"
            colors={[palette.warning, '#D97706']}
            value={format(result.total)}
            caption={`Net disbursed to you: ${format(result.netDisbursed)}`}
          />
          <View className="flex-row gap-3 mt-4">
            <ResultCard
              className="flex-1"
              icon="file-percent"
              label="Base Fee"
              value={format(result.fee)}
              accent={theme.colors.primary}
            />
            <ResultCard
              className="flex-1"
              icon="bank-outline"
              label="GST"
              value={format(result.gst)}
              accent={theme.colors.secondary}
            />
          </View>
          <Text className="text-xs text-ink-muted dark:text-ink-dark-muted text-center mt-4 leading-5">
            Most lenders deduct the processing fee upfront, so the amount
            credited to you is the loan minus this cost.
          </Text>
        </FadeInView>
      </ScrollView>
    </ScreenContainer>
  );
};

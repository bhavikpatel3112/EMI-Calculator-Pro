import React, {useMemo, useState} from 'react';
import {ScrollView, Text, View} from 'react-native';
import type {BottomTabScreenProps} from '@react-navigation/bottom-tabs';
import type {CompositeScreenProps} from '@react-navigation/native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {
  AppButton,
  AppCard,
  AppHeader,
  AppInput,
  LoanPresetCard,
  RecentCalculationCard,
  ScreenContainer,
  SectionTitle,
  SegmentedControl,
  Slider,
} from '../components';
import {FadeInView} from '../components/FadeInView';
import {Icon} from '../components/Icon';
import {loanPresets} from '../data/loanPresets';
import {strings} from '../constants/strings';
import {useCurrency} from '../hooks/useCurrency';
import {useTheme} from '../context/ThemeContext';
import {useHistoryStore} from '../store/useHistoryStore';
import {calculateEMI} from '../utils/emiCalculator';
import {parseAmount, validateEMIInput, isValid} from '../utils/validation';
import type {EMIInput, LoanTypeId, TenureUnit} from '../types';
import type {TabParamList} from '../navigation/types';
import type {RootStackParamList} from '../navigation/types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, 'Home'>,
  NativeStackScreenProps<RootStackParamList>
>;

/**
 * Home: pick a loan preset, enter amount / rate / tenure (via inputs or
 * sliders), preview the EMI live, then calculate to open the full breakdown.
 */
export const HomeScreen: React.FC<Props> = ({navigation}) => {
  const {theme} = useTheme();
  const {currency, currencyCode, format} = useCurrency();
  const calculations = useHistoryStore(s => s.calculations);
  const addCalculation = useHistoryStore(s => s.add);
  const toggleFavorite = useHistoryStore(s => s.toggleFavorite);

  const [preset, setPreset] = useState<LoanTypeId | null>(null);
  const [amount, setAmount] = useState('');
  const [rate, setRate] = useState('');
  const [tenure, setTenure] = useState('');
  const [tenureUnit, setTenureUnit] = useState<TenureUnit>('years');
  const [errors, setErrors] = useState<ReturnType<typeof validateEMIInput>>({});

  const applyPreset = (id: LoanTypeId) => {
    const p = loanPresets.find(x => x.id === id);
    if (!p) {
      return;
    }
    setPreset(id);
    setAmount(String(p.sampleAmount));
    setRate(String(p.sampleRate));
    // All sample tenures are whole years — show them that way.
    setTenureUnit('years');
    setTenure(String(Math.round(p.sampleTenureMonths / 12)));
    setErrors({});
  };

  const switchUnit = (unit: TenureUnit) => {
    if (unit === tenureUnit) {
      return;
    }
    const current = parseAmount(tenure);
    if (Number.isFinite(current) && current > 0) {
      setTenure(
        String(
          unit === 'months'
            ? Math.round(current * 12)
            : Math.max(1, Math.round(current / 12)),
        ),
      );
    }
    setTenureUnit(unit);
  };

  // Live preview — recomputed as the user types, only when inputs parse.
  const preview = useMemo(() => {
    const p = parseAmount(amount);
    const r = parseAmount(rate);
    const t = parseAmount(tenure);
    if (![p, r, t].every(v => Number.isFinite(v) && v > 0)) {
      return null;
    }
    return calculateEMI({principal: p, annualRate: r, tenure: t, tenureUnit});
  }, [amount, rate, tenure, tenureUnit]);

  const onCalculate = () => {
    const nextErrors = validateEMIInput({amount, rate, tenure, tenureUnit});
    setErrors(nextErrors);
    if (!isValid(nextErrors)) {
      return;
    }
    const input: EMIInput = {
      principal: parseAmount(amount),
      annualRate: parseAmount(rate),
      tenure: parseAmount(tenure),
      tenureUnit,
    };
    addCalculation({
      input,
      result: calculateEMI(input),
      loanType: preset,
      currencyCode,
    });
    navigation.navigate('Result', {input, loanType: preset});
  };

  const recents = calculations.slice(0, 3);
  const tenureMax = tenureUnit === 'years' ? 30 : 360;

  return (
    <ScreenContainer edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{paddingBottom: 32}}>
        <AppHeader title={strings.appName} subtitle={strings.tagline} large />

        {/* Loan presets */}
        <FadeInView delay={60}>
          <View className="px-5">
            <SectionTitle
              title={strings.home.presetsTitle}
              subtitle={strings.home.presetsSubtitle}
            />
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={{paddingHorizontal: 20}}>
            {loanPresets.map(item => (
              <LoanPresetCard
                key={item.id}
                preset={item}
                selected={preset === item.id}
                onPress={() => applyPreset(item.id)}
              />
            ))}
          </ScrollView>
        </FadeInView>

        {/* Inputs */}
        <FadeInView delay={140} className="px-5 mt-5">
          <AppCard>
            <SectionTitle title={strings.home.inputTitle} />

            <AppInput
              label={strings.home.loanAmount}
              value={amount}
              onChangeText={t => {
                setAmount(t);
                setErrors(e => ({...e, amount: undefined}));
              }}
              prefix={currency.symbol}
              icon="cash-multiple"
              placeholder="0"
              error={errors.amount}
              maxLength={12}
            />

            <AppInput
              label={strings.home.interestRate}
              value={rate}
              onChangeText={t => {
                setRate(t);
                setErrors(e => ({...e, rate: undefined}));
              }}
              suffix="% p.a."
              icon="percent"
              placeholder="0.0"
              error={errors.rate}
              maxLength={6}
            />
            <Slider
              label="Adjust rate"
              min={1}
              max={30}
              step={0.1}
              value={parseAmount(rate) || 1}
              onChange={v => setRate(v.toFixed(1))}
              formatValue={v => `${v.toFixed(1)}%`}
            />

            <View className="h-px bg-hairline dark:bg-hairline-dark my-3" />

            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-sm font-semibold text-ink-muted dark:text-ink-dark-muted">
                {strings.home.tenure}
              </Text>
              <View style={{width: 180}}>
                <SegmentedControl<TenureUnit>
                  options={[
                    {label: strings.home.years, value: 'years'},
                    {label: strings.home.months, value: 'months'},
                  ]}
                  value={tenureUnit}
                  onChange={switchUnit}
                />
              </View>
            </View>

            <AppInput
              label={`Tenure (${tenureUnit})`}
              value={tenure}
              onChangeText={t => {
                setTenure(t);
                setErrors(e => ({...e, tenure: undefined}));
              }}
              icon="calendar-range"
              placeholder="0"
              error={errors.tenure}
              maxLength={4}
            />
            <Slider
              label="Adjust tenure"
              min={1}
              max={tenureMax}
              step={1}
              value={parseAmount(tenure) || 1}
              onChange={v => setTenure(String(v))}
              formatValue={v => `${v} ${tenureUnit}`}
            />
          </AppCard>

          {/* Live preview */}
          {preview && preview.emi > 0 && (
            <FadeInView delay={0} className="mt-4">
              <View className="flex-row items-center justify-between rounded-2xl bg-accent-soft dark:bg-surface-dark-alt px-4 py-3">
                <View className="flex-row items-center">
                  <Icon name="flash" size={18} color={theme.colors.accent} />
                  <Text className="text-sm font-semibold text-ink dark:text-ink-dark ml-2">
                    Estimated EMI
                  </Text>
                </View>
                <Text className="text-lg font-extrabold text-accent">
                  {format(preview.emi)}
                </Text>
              </View>
            </FadeInView>
          )}

          <View className="mt-5">
            <AppButton
              label={strings.home.calculate}
              icon="calculator"
              onPress={onCalculate}
              size="lg"
            />
          </View>
        </FadeInView>

        {/* Recent */}
        {recents.length > 0 && (
          <FadeInView delay={220} className="px-5 mt-7">
            <SectionTitle
              title={strings.home.recentTitle}
              actionLabel="See all"
              onAction={() => navigation.navigate('History')}
            />
            {recents.map(item => (
              <RecentCalculationCard
                key={item.id}
                item={item}
                onPress={() =>
                  navigation.navigate('Result', {
                    input: item.input,
                    loanType: item.loanType,
                  })
                }
                onToggleFavorite={() => toggleFavorite(item.id)}
              />
            ))}
          </FadeInView>
        )}
      </ScrollView>
    </ScreenContainer>
  );
};

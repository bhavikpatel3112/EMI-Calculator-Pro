import React, {useState} from 'react';
import {Pressable, ScrollView, Text, View} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {
  AmortizationTable,
  AnimatedNumber,
  AppButton,
  AppCard,
  AppHeader,
  DonutChart,
  ProgressRing,
  ResultCard,
  ScreenContainer,
  SectionTitle,
  SummaryCard,
} from '../components';
import {FadeInView} from '../components/FadeInView';
import {Icon} from '../components/Icon';
import {getPresetById} from '../data/loanPresets';
import {strings} from '../constants/strings';
import {useCurrency} from '../hooks/useCurrency';
import {useEMICalculator} from '../hooks/useEMICalculator';
import {useTheme} from '../context/ThemeContext';
import {copyText, shareText} from '../services/shareService';
import {formatDuration, formatPercent} from '../utils/formatter';
import type {RootStackParamList} from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Result'>;

/**
 * Full EMI breakdown: hero EMI with an interest-share ring, stat grid, a
 * principal-vs-interest donut and an expandable amortization schedule. Also
 * hosts share / copy actions (calculations auto-save to history on calculate).
 */
export const ResultScreen: React.FC<Props> = ({route, navigation}) => {
  const {input, loanType} = route.params;
  const {theme} = useTheme();
  const {format} = useCurrency();

  const calc = useEMICalculator(input);
  const [showSchedule, setShowSchedule] = useState(false);

  if (!calc) {
    return null;
  }
  const {result, schedule} = calc;
  const preset = getPresetById(loanType);
  const heroColors = preset?.gradient;

  const buildShareText = () =>
    [
      `${strings.appName} — EMI Breakdown`,
      '',
      `Loan Amount: ${format(result.principal)}`,
      `Interest Rate: ${input.annualRate}% p.a.`,
      `Tenure: ${formatDuration(result.months)}`,
      '',
      `Monthly EMI: ${format(result.emi)}`,
      `Total Interest: ${format(result.totalInterest)}`,
      `Total Payable: ${format(result.totalPayable)}`,
    ].join('\n');

  const onShare = () => shareText(buildShareText());

  const onCopy = () => copyText(buildShareText(), strings.result.copied);

  return (
    <ScreenContainer edges={['top', 'bottom']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: 32}}>
        <AppHeader
          title={strings.result.title}
          subtitle={preset ? preset.label : 'Custom loan'}
          onBack={() => navigation.goBack()}
          right={
            <Pressable
              onPress={onShare}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel="Share result"
              className="w-10 h-10 rounded-full items-center justify-center bg-surface dark:bg-surface-dark-alt border border-hairline dark:border-hairline-dark">
              <Icon name="share-variant" size={20} color={theme.colors.text} />
            </Pressable>
          }
        />

        <View className="px-5">
          {/* Hero */}
          <FadeInView delay={60}>
            <SummaryCard
              label={strings.result.monthlyEmi}
              colors={heroColors}
              value={
                <AnimatedNumber
                  value={result.emi}
                  format={v => format(v)}
                  className="text-white text-4xl font-extrabold"
                />
              }
              caption={`for ${formatDuration(result.months)} @ ${input.annualRate}%`}
              right={
                <ProgressRing
                  progress={result.interestPercentage}
                  size={92}
                  strokeWidth={9}
                  color="#FFFFFF"
                  trackColor="rgba(255,255,255,0.28)">
                  <Text className="text-white text-lg font-extrabold">
                    {Math.round(result.interestPercentage)}%
                  </Text>
                  <Text className="text-white/80 text-[10px] font-semibold">
                    interest
                  </Text>
                </ProgressRing>
              }
            />
          </FadeInView>

          {/* Stat grid */}
          <FadeInView delay={140} className="mt-4">
            <View className="flex-row gap-3">
              <ResultCard
                className="flex-1"
                icon="bank"
                label={strings.result.principal}
                value={format(result.principal)}
                accent={theme.colors.primary}
              />
              <ResultCard
                className="flex-1"
                icon="trending-up"
                label={strings.result.interest}
                value={format(result.totalInterest)}
                accent={theme.colors.warning}
              />
            </View>
            <View className="flex-row gap-3 mt-3">
              <ResultCard
                className="flex-1"
                icon="cash-multiple"
                label={strings.result.totalPayable}
                value={format(result.totalPayable)}
                accent={theme.colors.accent}
              />
              <ResultCard
                className="flex-1"
                icon="chart-arc"
                label={strings.result.interestShare}
                value={formatPercent(result.interestPercentage)}
                accent={theme.colors.secondary}
              />
            </View>
          </FadeInView>

          {/* Breakup donut */}
          <FadeInView delay={220} className="mt-4">
            <AppCard>
              <SectionTitle title={strings.result.breakup} />
              <View className="items-center py-2">
                <DonutChart
                  principal={result.principal}
                  interest={result.totalInterest}
                  principalColor={theme.colors.primary}
                  interestColor={theme.colors.warning}>
                  <Text className="text-xs text-ink-muted dark:text-ink-dark-muted">
                    Total
                  </Text>
                  <Text
                    className="text-lg font-extrabold text-ink dark:text-ink-dark"
                    adjustsFontSizeToFit
                    numberOfLines={1}>
                    {format(result.totalPayable)}
                  </Text>
                </DonutChart>
              </View>
              <View className="flex-row justify-center gap-6 mt-2">
                <Legend
                  color={theme.colors.primary}
                  label={strings.result.principal}
                  value={format(result.principal)}
                />
                <Legend
                  color={theme.colors.warning}
                  label={strings.result.interest}
                  value={format(result.totalInterest)}
                />
              </View>
            </AppCard>
          </FadeInView>

          {/* Amortization */}
          <FadeInView delay={300} className="mt-4">
            <AppCard>
              <Pressable
                onPress={() => setShowSchedule(s => !s)}
                accessibilityRole="button"
                className="flex-row items-center justify-between">
                <View className="flex-1">
                  <Text className="text-lg font-bold text-ink dark:text-ink-dark">
                    {strings.result.schedule}
                  </Text>
                  <Text className="text-xs text-ink-muted dark:text-ink-dark-muted mt-0.5">
                    {showSchedule
                      ? strings.result.hideSchedule
                      : strings.result.viewSchedule}
                  </Text>
                </View>
                <Icon
                  name={showSchedule ? 'chevron-up' : 'chevron-down'}
                  size={24}
                  color={theme.colors.textMuted}
                />
              </Pressable>

              {showSchedule && (
                <View className="mt-4">
                  <AmortizationTable rows={schedule} />
                </View>
              )}
            </AppCard>
          </FadeInView>

          {/* Actions */}
          <View className="flex-row gap-3 mt-5">
            <View className="flex-1">
              <AppButton
                label={strings.result.copy}
                icon="content-copy"
                variant="ghost"
                onPress={onCopy}
              />
            </View>
            <View className="flex-1">
              <AppButton
                label={strings.result.share}
                icon="share-variant"
                variant="primary"
                onPress={onShare}
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
};

const Legend: React.FC<{color: string; label: string; value: string}> = ({
  color,
  label,
  value,
}) => (
  <View className="flex-row items-center">
    <View
      className="w-3 h-3 rounded-full mr-2"
      style={{backgroundColor: color}}
    />
    <View>
      <Text className="text-xs text-ink-muted dark:text-ink-dark-muted">
        {label}
      </Text>
      <Text className="text-sm font-bold text-ink dark:text-ink-dark">
        {value}
      </Text>
    </View>
  </View>
);

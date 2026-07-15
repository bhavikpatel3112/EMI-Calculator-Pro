import React, {useState} from 'react';
import {Alert, ScrollView, Text, View} from 'react-native';
import type {BottomTabScreenProps} from '@react-navigation/bottom-tabs';
import type {CompositeScreenProps} from '@react-navigation/native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {
  AppHeader,
  OptionSheet,
  ScreenContainer,
  SectionTitle,
  SegmentedControl,
  SettingsRow,
} from '../components';
import {FadeInView} from '../components/FadeInView';
import {currencies} from '../data/currencies';
import {strings} from '../constants/strings';
import {useCurrency} from '../hooks/useCurrency';
import {useTheme} from '../context/ThemeContext';
import {useHistoryStore} from '../store/useHistoryStore';
import {useSettingsStore} from '../store/useSettingsStore';
import type {ThemeMode} from '../types';
import type {RootStackParamList, TabParamList} from '../navigation/types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, 'Settings'>,
  NativeStackScreenProps<RootStackParamList>
>;

/** Card wrapper that renders rows with hairline dividers between them. */
const Group: React.FC<{children: React.ReactNode}> = ({children}) => {
  const items = React.Children.toArray(children);
  return (
    <View className="rounded-2xl bg-surface dark:bg-surface-dark border border-hairline dark:border-hairline-dark overflow-hidden">
      {items.map((child, index) => (
        <View key={index}>
          {index > 0 && (
            <View className="h-px bg-hairline dark:bg-hairline-dark ml-16" />
          )}
          {child}
        </View>
      ))}
    </View>
  );
};

export const SettingsScreen: React.FC<Props> = ({navigation}) => {
  const {mode, setMode} = useTheme();
  const {currency, currencyCode, setCurrency} = useCurrency();
  const clearHistory = useHistoryStore(s => s.clear);
  const resetSettings = useSettingsStore(s => s.resetSettings);

  const [currencySheet, setCurrencySheet] = useState(false);

  const confirmReset = () => {
    Alert.alert(
      strings.settings.resetCalculator,
      'This clears saved calculations and restores default preferences.',
      [
        {text: strings.common.cancel, style: 'cancel'},
        {
          text: strings.common.reset,
          style: 'destructive',
          onPress: () => {
            clearHistory();
            resetSettings();
          },
        },
      ],
    );
  };

  return (
    <ScreenContainer edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: 32, paddingHorizontal: 20}}>
        <AppHeader title={strings.settings.title} large />

        {/* Appearance */}
        <FadeInView delay={60}>
          <SectionTitle title={strings.settings.appearance} />
          <View className="rounded-2xl bg-surface dark:bg-surface-dark border border-hairline dark:border-hairline-dark p-4">
            <Text className="text-sm font-semibold text-ink-muted dark:text-ink-dark-muted mb-3">
              {strings.settings.theme}
            </Text>
            <SegmentedControl<ThemeMode>
              options={[
                {label: strings.settings.light, value: 'light'},
                {label: strings.settings.dark, value: 'dark'},
                {label: strings.settings.system, value: 'system'},
              ]}
              value={mode}
              onChange={setMode}
            />
          </View>
        </FadeInView>

        {/* Preferences */}
        <FadeInView delay={130} className="mt-5">
          <SectionTitle title={strings.settings.preferences} />
          <Group>
            <SettingsRow
              icon="currency-usd"
              label={strings.settings.currency}
              value={`${currency.symbol} ${currency.code}`}
              onPress={() => setCurrencySheet(true)}
            />
            <SettingsRow
              icon="translate"
              label={strings.settings.language}
              value="English"
              caption="More languages coming soon"
            />
          </Group>
        </FadeInView>

        {/* Calculators */}
        <FadeInView delay={200} className="mt-5">
          <SectionTitle title={strings.settings.tools} />
          <Group>
            <SettingsRow
              icon="cash-fast"
              label={strings.tools.prepayment}
              accent="#2563EB"
              onPress={() => navigation.navigate('Prepayment')}
            />
            <SettingsRow
              icon="account-check"
              label={strings.tools.eligibility}
              accent="#10B981"
              onPress={() => navigation.navigate('Eligibility')}
            />
            <SettingsRow
              icon="receipt"
              label={strings.tools.processingFee}
              accent="#F59E0B"
              onPress={() => navigation.navigate('ProcessingFee')}
            />
            <SettingsRow
              icon="scale-balance"
              label={strings.tools.comparison}
              accent="#0EA5E9"
              onPress={() => navigation.navigate('Comparison')}
            />
          </Group>
        </FadeInView>

        {/* About & data */}
        <FadeInView delay={270} className="mt-5">
          <SectionTitle title={strings.settings.data} />
          <Group>
            <SettingsRow
              icon="information-outline"
              label={strings.settings.about}
              onPress={() => navigation.navigate('About')}
            />
            <SettingsRow
              icon="shield-lock-outline"
              label={strings.settings.privacy}
              onPress={() => navigation.navigate('PrivacyPolicy')}
            />
            <SettingsRow
              icon="refresh"
              label={strings.settings.resetCalculator}
              caption={strings.settings.resetHint}
              danger
              onPress={confirmReset}
            />
          </Group>
        </FadeInView>

        <Text className="text-center text-xs text-ink-muted dark:text-ink-dark-muted mt-8">
          {strings.appName} · v{strings.version}
        </Text>
      </ScrollView>

      <OptionSheet
        visible={currencySheet}
        title={strings.settings.currency}
        selectedValue={currencyCode}
        onSelect={setCurrency}
        onClose={() => setCurrencySheet(false)}
        options={currencies.map(c => ({
          label: c.label,
          value: c.code,
          caption: c.code,
          glyph: c.symbol.trim(),
        }))}
      />
    </ScreenContainer>
  );
};

import React from 'react';
import {ScrollView, Text, View} from 'react-native';
import type {BottomTabScreenProps} from '@react-navigation/bottom-tabs';
import type {CompositeScreenProps} from '@react-navigation/native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppCard, AppHeader, ScreenContainer} from '../components';
import {FadeInView} from '../components/FadeInView';
import {Icon} from '../components/Icon';
import {strings} from '../constants/strings';
import {useTheme} from '../context/ThemeContext';
import type {RootStackParamList, TabParamList} from '../navigation/types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, 'Tools'>,
  NativeStackScreenProps<RootStackParamList>
>;

/** Only param-less (or optional-param) routes are reachable from here. */
type ToolRoute = 'Prepayment' | 'Eligibility' | 'ProcessingFee' | 'Comparison';

interface Tool {
  title: string;
  desc: string;
  icon: string;
  accent: string;
  route: ToolRoute;
}

/** Hub for the bonus calculators. Each card pushes its dedicated screen. */
export const ToolsScreen: React.FC<Props> = ({navigation}) => {
  const {theme} = useTheme();

  const tools: Tool[] = [
    {
      title: strings.tools.prepayment,
      desc: strings.tools.prepaymentDesc,
      icon: 'cash-fast',
      accent: theme.colors.primary,
      route: 'Prepayment',
    },
    {
      title: strings.tools.eligibility,
      desc: strings.tools.eligibilityDesc,
      icon: 'account-check',
      accent: theme.colors.accent,
      route: 'Eligibility',
    },
    {
      title: strings.tools.processingFee,
      desc: strings.tools.processingFeeDesc,
      icon: 'receipt',
      accent: theme.colors.warning,
      route: 'ProcessingFee',
    },
    {
      title: strings.tools.comparison,
      desc: strings.tools.comparisonDesc,
      icon: 'scale-balance',
      accent: theme.colors.secondary,
      route: 'Comparison',
    },
  ];

  return (
    <ScreenContainer edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingBottom: 24}}>
        <AppHeader title={strings.tools.title} subtitle={strings.tools.subtitle} large />

        <View className="px-5">
          {tools.map((tool, index) => (
            <FadeInView key={tool.route} delay={60 + index * 70} className="mb-3">
              <AppCard onPress={() => navigation.navigate(tool.route)} className="flex-row items-center">
                <View
                  className="w-12 h-12 rounded-2xl items-center justify-center mr-4"
                  style={{backgroundColor: tool.accent + '22'}}>
                  <Icon name={tool.icon} size={24} color={tool.accent} />
                </View>
                <View className="flex-1">
                  <Text className="text-base font-bold text-ink dark:text-ink-dark">
                    {tool.title}
                  </Text>
                  <Text className="text-sm text-ink-muted dark:text-ink-dark-muted mt-0.5">
                    {tool.desc}
                  </Text>
                </View>
                <Icon name="chevron-right" size={22} color={theme.colors.textMuted} />
              </AppCard>
            </FadeInView>
          ))}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
};

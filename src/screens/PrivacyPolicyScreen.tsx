import React from 'react';
import {ScrollView, Text, View} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppCard, AppHeader, ScreenContainer} from '../components';
import {FadeInView} from '../components/FadeInView';
import {Icon} from '../components/Icon';
import {strings} from '../constants/strings';
import {useTheme} from '../context/ThemeContext';
import type {RootStackParamList} from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'PrivacyPolicy'>;

/** Static privacy policy. All points reinforce the offline/no-tracking stance. */
export const PrivacyPolicyScreen: React.FC<Props> = ({navigation}) => {
  const {theme} = useTheme();

  return (
    <ScreenContainer edges={['top', 'bottom']}>
      <AppHeader
        title={strings.privacy.title}
        onBack={() => navigation.goBack()}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingHorizontal: 20, paddingBottom: 32}}>
        <FadeInView delay={60}>
          <View className="items-center mb-5">
            <View className="w-16 h-16 rounded-3xl items-center justify-center bg-primary-soft dark:bg-surface-dark-alt mb-3">
              <Icon name="shield-check" size={32} color={theme.colors.primary} />
            </View>
            <Text className="text-base text-ink-muted dark:text-ink-dark-muted text-center leading-6">
              {strings.privacy.intro}
            </Text>
          </View>
        </FadeInView>

        <FadeInView delay={130}>
          <AppCard>
            {strings.privacy.points.map((point, index) => (
              <View
                key={point}
                className={`flex-row ${
                  index < strings.privacy.points.length - 1 ? 'mb-4' : ''
                }`}>
                <View className="mt-0.5 mr-3">
                  <Icon name="check-circle" size={18} color={theme.colors.accent} />
                </View>
                <Text className="flex-1 text-sm text-ink dark:text-ink-dark leading-6">
                  {point}
                </Text>
              </View>
            ))}
          </AppCard>
        </FadeInView>

        <Text className="text-center text-xs text-ink-muted dark:text-ink-dark-muted mt-6">
          {strings.appName} · v{strings.version}
        </Text>
      </ScrollView>
    </ScreenContainer>
  );
};

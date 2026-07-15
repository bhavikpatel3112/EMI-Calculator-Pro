import React from 'react';
import {ScrollView, Text, View} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {AppCard, AppHeader, ScreenContainer, SectionTitle} from '../components';
import {FadeInView} from '../components/FadeInView';
import {GradientView} from '../components/GradientView';
import {Icon} from '../components/Icon';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {libraries} from '../data/libraries';
import {palette} from '../constants/colors';
import {strings} from '../constants/strings';
import type {RootStackParamList} from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'About'>;

const Fact: React.FC<{label: string; value: string}> = ({label, value}) => (
  <View className="flex-row items-center justify-between py-3">
    <Text className="text-sm text-ink-muted dark:text-ink-dark-muted">
      {label}
    </Text>
    <Text className="text-sm font-bold text-ink dark:text-ink-dark">{value}</Text>
  </View>
);

export const AboutScreen: React.FC<Props> = ({navigation}) => (
  <ScreenContainer edges={['top', 'bottom']}>
    <AppHeader title={strings.about.title} onBack={() => navigation.goBack()} />
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={{paddingHorizontal: 20, paddingBottom: 32}}>
      <FadeInView delay={60}>
        <View className="items-center py-4">
          <GradientView
            colors={[palette.primaryLight, palette.primaryDark]}
            className="w-24 h-24 rounded-[28px] items-center justify-center mb-4">
            <MaterialCommunityIcons
              name="calculator-variant"
              size={52}
              color={palette.white}
            />
          </GradientView>
          <Text className="text-xl font-extrabold text-ink dark:text-ink-dark">
            {strings.appName}
          </Text>
          <Text className="text-sm text-ink-muted dark:text-ink-dark-muted mt-1 text-center leading-6 px-4">
            {strings.about.description}
          </Text>
        </View>
      </FadeInView>

      <FadeInView delay={130} className="mt-2">
        <AppCard>
          <Fact label="Version" value={strings.version} />
          <View className="h-px bg-hairline dark:bg-hairline-dark" />
          <Fact label="Developer" value={strings.developer} />
          <View className="h-px bg-hairline dark:bg-hairline-dark" />
          <Fact label="Platform" value={strings.about.madeWith} />
        </AppCard>
      </FadeInView>

      <FadeInView delay={200} className="mt-5">
        <SectionTitle title={strings.about.libraries} />
        <AppCard>
          {libraries.map((lib, index) => (
            <View
              key={lib.name}
              className={`flex-row items-center ${
                index < libraries.length - 1 ? 'mb-3' : ''
              }`}>
              <Icon name="package-variant-closed" size={16} />
              <Text className="flex-1 text-sm font-semibold text-ink dark:text-ink-dark ml-3">
                {lib.name}
              </Text>
              <Text className="text-xs text-ink-muted dark:text-ink-dark-muted">
                {lib.purpose}
              </Text>
            </View>
          ))}
        </AppCard>
      </FadeInView>

      <Text className="text-center text-xs text-ink-muted dark:text-ink-dark-muted mt-8">
        Made with ♥ in India
      </Text>
    </ScrollView>
  </ScreenContainer>
);

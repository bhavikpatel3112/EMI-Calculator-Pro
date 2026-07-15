import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {TabNavigator} from './TabNavigator';
import {SplashScreen} from '../screens/SplashScreen';
import {OnboardingScreen} from '../screens/OnboardingScreen';
import {ResultScreen} from '../screens/ResultScreen';
import {PrivacyPolicyScreen} from '../screens/PrivacyPolicyScreen';
import {AboutScreen} from '../screens/AboutScreen';
import {PrepaymentScreen} from '../screens/PrepaymentScreen';
import {EligibilityScreen} from '../screens/EligibilityScreen';
import {ProcessingFeeScreen} from '../screens/ProcessingFeeScreen';
import {ComparisonScreen} from '../screens/ComparisonScreen';
import type {RootStackParamList} from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

/**
 * App root. Starts on Splash, which routes to Onboarding (first launch) or the
 * main tabs. Detail + tool screens are pushed on top of the tabs.
 */
export const RootNavigator: React.FC = () => (
  <Stack.Navigator
    initialRouteName="Splash"
    screenOptions={{
      headerShown: false,
      animation: 'slide_from_right',
      contentStyle: {backgroundColor: 'transparent'},
    }}>
    <Stack.Screen name="Splash" component={SplashScreen} />
    <Stack.Screen
      name="Onboarding"
      component={OnboardingScreen}
      options={{animation: 'fade'}}
    />
    <Stack.Screen name="Main" component={TabNavigator} />
    <Stack.Screen
      name="Result"
      component={ResultScreen}
      options={{animation: 'slide_from_bottom'}}
    />
    <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicyScreen} />
    <Stack.Screen name="About" component={AboutScreen} />
    <Stack.Screen name="Prepayment" component={PrepaymentScreen} />
    <Stack.Screen name="Eligibility" component={EligibilityScreen} />
    <Stack.Screen name="ProcessingFee" component={ProcessingFeeScreen} />
    <Stack.Screen name="Comparison" component={ComparisonScreen} />
  </Stack.Navigator>
);

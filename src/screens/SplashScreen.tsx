import React, {useEffect} from 'react';
import {Text, View} from 'react-native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {GradientView} from '../components/GradientView';
import {palette} from '../constants/colors';
import {strings} from '../constants/strings';
import {hideBootSplash} from '../services/bootsplash';
import {useSettingsStore} from '../store/useSettingsStore';
import type {RootStackParamList} from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Splash'>;

const MIN_VISIBLE_MS = 1400;

/**
 * Branded splash. Waits for the persisted store to hydrate (and a minimum
 * display time) before routing to Onboarding or the main tabs.
 */
export const SplashScreen: React.FC<Props> = ({navigation}) => {
  const hydrated = useSettingsStore(state => state.hydrated);
  const hasOnboarded = useSettingsStore(state => state.hasOnboarded);

  const scale = useSharedValue(0.6);
  const opacity = useSharedValue(0);
  const textOpacity = useSharedValue(0);

  // Fade out the native splash once the JS splash is on screen — both show the
  // same badge in the same place, so the hand-off is seamless.
  useEffect(() => {
    hideBootSplash();
  }, []);

  useEffect(() => {
    opacity.value = withTiming(1, {duration: 500});
    scale.value = withSequence(
      withTiming(1.08, {duration: 500}),
      withTiming(1, {duration: 240}),
    );
    textOpacity.value = withDelay(400, withTiming(1, {duration: 500}));
  }, [opacity, scale, textOpacity]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (hydrated) {
        navigation.reset({
          index: 0,
          routes: [{name: hasOnboarded ? 'Main' : 'Onboarding'}],
        });
      }
    }, MIN_VISIBLE_MS);
    return () => clearTimeout(timer);
    // Re-run once hydration flips so we never route before data is ready.
  }, [hydrated, hasOnboarded, navigation]);

  const logoStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{scale: scale.value}],
  }));
  const textStyle = useAnimatedStyle(() => ({opacity: textOpacity.value}));

  return (
    <View className="flex-1 items-center justify-center bg-canvas dark:bg-canvas-dark">
      <Animated.View style={logoStyle}>
        <GradientView
          colors={[palette.primaryLight, palette.primaryDark]}
          className="w-28 h-28 rounded-[32px] items-center justify-center">
          <MaterialCommunityIcons
            name="calculator-variant"
            size={60}
            color={palette.white}
          />
        </GradientView>
      </Animated.View>

      <Animated.View style={textStyle} className="items-center mt-6">
        <Text className="text-2xl font-extrabold text-ink dark:text-ink-dark">
          {strings.appName}
        </Text>
        <Text className="text-sm text-ink-muted dark:text-ink-dark-muted mt-1">
          {strings.tagline}
        </Text>
      </Animated.View>
    </View>
  );
};

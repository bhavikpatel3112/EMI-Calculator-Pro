import React, {useRef, useState} from 'react';
import {Dimensions, Pressable, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import Animated, {
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
  interpolate,
  type SharedValue,
} from 'react-native-reanimated';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {AppButton} from '../components/AppButton';
import {GradientView} from '../components/GradientView';
import {palette} from '../constants/colors';
import {strings} from '../constants/strings';
import {useSettingsStore} from '../store/useSettingsStore';
import type {RootStackParamList} from '../navigation/types';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

const {width} = Dimensions.get('window');
const slides = strings.onboarding;

/** A single animated pagination dot that widens when active. */
const Dot: React.FC<{index: number; scrollX: SharedValue<number>}> = ({
  index,
  scrollX,
}) => {
  const style = useAnimatedStyle(() => {
    const inputRange = [(index - 1) * width, index * width, (index + 1) * width];
    return {
      width: interpolate(scrollX.value, inputRange, [8, 24, 8], 'clamp'),
      opacity: interpolate(scrollX.value, inputRange, [0.4, 1, 0.4], 'clamp'),
    };
  });
  return (
    <Animated.View
      style={style}
      className="h-2 rounded-full bg-primary dark:bg-primary-light mx-1"
    />
  );
};

/** First-run onboarding carousel with paged slides and stagger animations. */
export const OnboardingScreen: React.FC<Props> = ({navigation}) => {
  const insets = useSafeAreaInsets();
  const completeOnboarding = useSettingsStore(s => s.completeOnboarding);
  const scrollRef = useRef<React.ElementRef<typeof Animated.ScrollView>>(null);
  const [index, setIndex] = useState(0);
  const scrollX = useSharedValue(0);

  const onScroll = useAnimatedScrollHandler({
    onScroll: e => {
      scrollX.value = e.contentOffset.x;
    },
  });

  const finish = () => {
    completeOnboarding();
    navigation.reset({index: 0, routes: [{name: 'Main'}]});
  };

  const goNext = () => {
    if (index >= slides.length - 1) {
      finish();
      return;
    }
    const next = index + 1;
    scrollRef.current?.scrollTo({x: next * width, animated: true});
    setIndex(next);
  };

  return (
    <View
      className="flex-1 bg-canvas dark:bg-canvas-dark"
      style={{paddingTop: insets.top, paddingBottom: insets.bottom}}>
      <View className="items-end px-5 pt-2">
        <Pressable onPress={finish} hitSlop={12} accessibilityRole="button">
          <Text className="text-sm font-semibold text-ink-muted dark:text-ink-dark-muted">
            {strings.common.skip}
          </Text>
        </Pressable>
      </View>

      <Animated.ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        onMomentumScrollEnd={e =>
          setIndex(Math.round(e.nativeEvent.contentOffset.x / width))
        }
        className="flex-1">
        {slides.map(slide => (
          <View key={slide.title} style={{width}} className="items-center justify-center px-8">
            <GradientView
              colors={[palette.primaryLight, palette.primaryDark]}
              className="w-40 h-40 rounded-[44px] items-center justify-center mb-10">
              <MaterialCommunityIcons
                name={slide.icon}
                size={82}
                color={palette.white}
              />
            </GradientView>
            <Text className="text-2xl font-extrabold text-ink dark:text-ink-dark text-center">
              {slide.title}
            </Text>
            <Text className="text-base text-ink-muted dark:text-ink-dark-muted text-center mt-3 leading-6">
              {slide.description}
            </Text>
          </View>
        ))}
      </Animated.ScrollView>

      <View className="px-6 pb-4">
        <View className="flex-row justify-center mb-8">
          {slides.map((slide, i) => (
            <Dot key={slide.title} index={i} scrollX={scrollX} />
          ))}
        </View>
        <AppButton
          label={
            index >= slides.length - 1
              ? strings.common.getStarted
              : strings.common.next
          }
          icon="arrow-right"
          iconPosition="right"
          onPress={goNext}
        />
      </View>
    </View>
  );
};

import React from 'react';
import {Pressable, Text, View} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {GradientView} from './GradientView';
import {palette} from '../constants/colors';
import type {LoanPreset} from '../types';

interface LoanPresetCardProps {
  preset: LoanPreset;
  selected: boolean;
  onPress: () => void;
}

/**
 * Horizontally scrollable loan-type chip. Selected state lifts the card and
 * shows a gradient face; unselected is a quiet surface tile.
 */
export const LoanPresetCard: React.FC<LoanPresetCardProps> = ({
  preset,
  selected,
  onPress,
}) => {
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{scale: scale.value}],
  }));

  return (
    <Animated.View style={animatedStyle}>
      <Pressable
        onPress={onPress}
        onPressIn={() => {
          scale.value = withTiming(0.95, {duration: 110});
        }}
        onPressOut={() => {
          scale.value = withTiming(1, {duration: 160});
        }}
        accessibilityRole="button"
        accessibilityState={{selected}}
        accessibilityLabel={`${preset.label}, ${preset.description}`}
        className="mr-3 rounded-2xl overflow-hidden"
        style={{width: 140}}>
        {selected ? (
          <GradientView colors={preset.gradient} className="p-4" style={{height: 132}}>
            <View className="w-11 h-11 rounded-xl bg-white/25 items-center justify-center">
              <MaterialCommunityIcons
                name={preset.icon}
                size={24}
                color={palette.white}
              />
            </View>
            <View className="flex-1 justify-end">
              <Text className="text-white font-bold text-base">
                {preset.label}
              </Text>
              <Text className="text-white/80 text-xs mt-0.5" numberOfLines={1}>
                {preset.sampleRate}% · {preset.description}
              </Text>
            </View>
          </GradientView>
        ) : (
          <View
            className="p-4 bg-surface dark:bg-surface-dark border border-hairline dark:border-hairline-dark"
            style={{height: 132}}>
            <View
              className="w-11 h-11 rounded-xl items-center justify-center"
              style={{backgroundColor: preset.gradient[0] + '22'}}>
              <MaterialCommunityIcons
                name={preset.icon}
                size={24}
                color={preset.gradient[0]}
              />
            </View>
            <View className="flex-1 justify-end">
              <Text className="text-ink dark:text-ink-dark font-bold text-base">
                {preset.label}
              </Text>
              <Text
                className="text-ink-muted dark:text-ink-dark-muted text-xs mt-0.5"
                numberOfLines={1}>
                {preset.sampleRate}% · {preset.description}
              </Text>
            </View>
          </View>
        )}
      </Pressable>
    </Animated.View>
  );
};

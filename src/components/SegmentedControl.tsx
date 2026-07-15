import React, {useState} from 'react';
import {LayoutChangeEvent, Pressable, Text, View} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useDerivedValue,
  withTiming,
} from 'react-native-reanimated';

export interface SegmentOption<T extends string> {
  label: string;
  value: T;
}

interface SegmentedControlProps<T extends string> {
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
}

/**
 * Pill segmented control with an animated sliding thumb. Generic over the value
 * type so it can drive tenure units, theme mode, etc.
 */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  className,
}: SegmentedControlProps<T>) {
  const [width, setWidth] = useState(0);
  const count = options.length;
  // Account for the 4px padding on each side (p-1) so the thumb aligns.
  const segmentWidth = width > 0 ? (width - 8) / count : 0;
  const activeIndex = Math.max(
    0,
    options.findIndex(o => o.value === value),
  );

  const onLayout = (e: LayoutChangeEvent) =>
    setWidth(e.nativeEvent.layout.width);

  const translateX = useDerivedValue(
    () => withTiming(activeIndex * segmentWidth, {duration: 220}),
    [activeIndex, segmentWidth],
  );

  const thumbStyle = useAnimatedStyle(() => ({
    width: segmentWidth,
    transform: [{translateX: translateX.value}],
  }));

  return (
    <View
      onLayout={onLayout}
      className={`flex-row rounded-2xl bg-surface-alt dark:bg-surface-dark-alt p-1 ${
        className ?? ''
      }`}>
      {width > 0 && (
        <Animated.View
          style={thumbStyle}
          className="absolute top-1 bottom-1 left-1 rounded-xl bg-surface dark:bg-surface-dark shadow-sm"
        />
      )}
      {options.map(option => {
        const selected = option.value === value;
        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            accessibilityRole="button"
            accessibilityState={{selected}}
            className="flex-1 py-2.5 items-center justify-center rounded-xl"
            style={{minHeight: 44}}>
            <Text
              className={`text-sm font-bold ${
                selected
                  ? 'text-primary dark:text-primary-light'
                  : 'text-ink-muted dark:text-ink-dark-muted'
              }`}>
              {option.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

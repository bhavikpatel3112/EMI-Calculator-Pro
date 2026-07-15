import React, {useEffect, useRef, useState} from 'react';
import {LayoutChangeEvent, Text, View} from 'react-native';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import {useTheme} from '../context/ThemeContext';

interface SliderProps {
  label: string;
  min: number;
  max: number;
  step?: number;
  value: number;
  onChange: (value: number) => void;
  /** Formats the value shown on the right of the label row. */
  formatValue?: (value: number) => string;
}

const THUMB = 26;

/**
 * Gesture-driven slider (react-native-gesture-handler v2 + Reanimated). The
 * thumb tracks the finger on the UI thread; committed values are pushed to JS
 * via runOnJS. External prop changes re-sync the thumb only while not dragging.
 */
export const Slider: React.FC<SliderProps> = ({
  label,
  min,
  max,
  step = 1,
  value,
  onChange,
  formatValue,
}) => {
  const {theme} = useTheme();
  const [width, setWidth] = useState(0);
  const usable = Math.max(width - THUMB, 1);

  const offset = useSharedValue(0);
  const start = useSharedValue(0);
  const draggingRef = useRef(false);

  const positionForValue = (v: number) =>
    ((clamp(v, min, max) - min) / (max - min)) * usable;

  // Re-sync from props (preset selection, text input) unless the user is dragging.
  useEffect(() => {
    if (!draggingRef.current) {
      offset.value = positionForValue(value);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, width]);

  const setDragging = (next: boolean) => {
    draggingRef.current = next;
  };

  const emit = (position: number) => {
    const ratio = position / usable;
    const raw = min + ratio * (max - min);
    const stepped = clamp(Math.round(raw / step) * step, min, max);
    onChange(stepped);
  };

  const pan = Gesture.Pan()
    .onBegin(() => {
      start.value = offset.value;
      runOnJS(setDragging)(true);
    })
    .onUpdate(event => {
      const next = clamp(start.value + event.translationX, 0, usable);
      offset.value = next;
      runOnJS(emit)(next);
    })
    .onFinalize(() => {
      runOnJS(setDragging)(false);
    });

  const thumbStyle = useAnimatedStyle(() => ({
    transform: [{translateX: offset.value}],
  }));
  const fillStyle = useAnimatedStyle(() => ({
    width: offset.value + THUMB / 2,
  }));

  const onLayout = (e: LayoutChangeEvent) =>
    setWidth(e.nativeEvent.layout.width);

  return (
    <View className="mb-4">
      <View className="flex-row items-center justify-between mb-3">
        <Text className="text-sm font-semibold text-ink-muted dark:text-ink-dark-muted">
          {label}
        </Text>
        <Text className="text-base font-extrabold text-primary dark:text-primary-light">
          {formatValue ? formatValue(value) : String(value)}
        </Text>
      </View>

      <GestureDetector gesture={pan}>
        <View onLayout={onLayout} className="justify-center" style={{height: THUMB}}>
          {/* Track */}
          <View
            className="rounded-full bg-surface-alt dark:bg-surface-dark-alt"
            style={{height: 6}}
          />
          {/* Fill */}
          <Animated.View
            style={[
              fillStyle,
              {
                position: 'absolute',
                height: 6,
                borderRadius: 999,
                backgroundColor: theme.colors.primary,
              },
            ]}
          />
          {/* Thumb */}
          <Animated.View
            style={[
              thumbStyle,
              {
                position: 'absolute',
                width: THUMB,
                height: THUMB,
                borderRadius: THUMB / 2,
                backgroundColor: theme.colors.surface,
                borderWidth: 3,
                borderColor: theme.colors.primary,
                ...theme.elevation.card,
              },
            ]}
          />
        </View>
      </GestureDetector>
    </View>
  );
};

const clamp = (v: number, min: number, max: number): number =>
  Math.min(Math.max(v, min), max);

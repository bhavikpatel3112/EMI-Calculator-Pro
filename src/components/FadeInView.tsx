import React, {useEffect} from 'react';
import {ViewProps} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

interface FadeInViewProps extends ViewProps {
  children: React.ReactNode;
  /** Stagger delay in ms. */
  delay?: number;
  /** Initial vertical offset (translateY) before settling to 0. */
  offset?: number;
  duration?: number;
}

/**
 * Reusable entrance animation: fades in while sliding up. Wrap cards/sections
 * and pass an increasing `delay` to stagger them.
 */
export const FadeInView: React.FC<FadeInViewProps> = ({
  children,
  delay = 0,
  offset = 16,
  duration = 420,
  style,
  ...rest
}) => {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withDelay(delay, withTiming(1, {duration}));
  }, [progress, delay, duration]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{translateY: (1 - progress.value) * offset}],
  }));

  return (
    <Animated.View style={[animatedStyle, style]} {...rest}>
      {children}
    </Animated.View>
  );
};

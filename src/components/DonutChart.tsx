import React, {useEffect} from 'react';
import {View} from 'react-native';
import Svg, {Circle, G} from 'react-native-svg';
import Animated, {
  useAnimatedProps,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

interface DonutChartProps {
  principal: number;
  interest: number;
  size?: number;
  strokeWidth?: number;
  principalColor: string;
  interestColor: string;
  children?: React.ReactNode;
}

/**
 * Principal-vs-interest donut. The interest arc is the full track; the
 * principal arc is drawn on top and animates its sweep on mount.
 */
export const DonutChart: React.FC<DonutChartProps> = ({
  principal,
  interest,
  size = 180,
  strokeWidth = 26,
  principalColor,
  interestColor,
  children,
}) => {
  const total = principal + interest;
  const principalFraction = total > 0 ? principal / total : 0;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const anim = useSharedValue(0);
  useEffect(() => {
    anim.value = withTiming(principalFraction, {duration: 1000});
  }, [principalFraction, anim]);

  const principalProps = useAnimatedProps(() => ({
    strokeDashoffset: circumference * (1 - anim.value),
  }));

  const center = size / 2;

  return (
    <View
      style={{width: size, height: size}}
      className="items-center justify-center">
      <Svg width={size} height={size}>
        <G rotation={-90} origin={`${center}, ${center}`}>
          {/* Interest fills the whole ring as the base layer. */}
          <Circle
            cx={center}
            cy={center}
            r={radius}
            stroke={interestColor}
            strokeWidth={strokeWidth}
            fill="none"
          />
          {/* Principal is layered on top and sweeps in. */}
          <AnimatedCircle
            cx={center}
            cy={center}
            r={radius}
            stroke={principalColor}
            strokeWidth={strokeWidth}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            animatedProps={principalProps}
          />
        </G>
      </Svg>
      <View className="absolute items-center justify-center">{children}</View>
    </View>
  );
};

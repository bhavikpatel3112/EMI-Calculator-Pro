import React, {useId} from 'react';
import {StyleSheet, View, ViewProps} from 'react-native';
import Svg, {Defs, LinearGradient, Rect, Stop} from 'react-native-svg';

interface GradientViewProps extends ViewProps {
  colors: [string, string];
  /** Gradient direction. */
  direction?: 'vertical' | 'horizontal' | 'diagonal';
  children?: React.ReactNode;
}

const coords = {
  vertical: {x1: '0', y1: '0', x2: '0', y2: '1'},
  horizontal: {x1: '0', y1: '0', x2: '1', y2: '0'},
  diagonal: {x1: '0', y1: '0', x2: '1', y2: '1'},
};

/**
 * A gradient background rendered with react-native-svg (no extra native
 * dependency). Round the corners on the container with a className + overflow
 * hidden and the fill clips to match.
 */
export const GradientView: React.FC<GradientViewProps> = ({
  colors,
  direction = 'diagonal',
  children,
  style,
  ...rest
}) => {
  const gradientId = `grad-${useId()}`;
  const c = coords[direction];

  return (
    <View style={[styles.hidden, style]} {...rest}>
      <Svg style={StyleSheet.absoluteFill}>
        <Defs>
          <LinearGradient id={gradientId} x1={c.x1} y1={c.y1} x2={c.x2} y2={c.y2}>
            <Stop offset="0" stopColor={colors[0]} />
            <Stop offset="1" stopColor={colors[1]} />
          </LinearGradient>
        </Defs>
        <Rect x="0" y="0" width="100%" height="100%" fill={`url(#${gradientId})`} />
      </Svg>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  hidden: {overflow: 'hidden'},
});

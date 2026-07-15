import React, {useEffect, useRef, useState} from 'react';
import {Text, TextProps} from 'react-native';

interface AnimatedNumberProps extends TextProps {
  value: number;
  /** Formats the interpolated number for display. */
  format: (value: number) => string;
  duration?: number;
}

/** Ease-out so the count-up decelerates naturally. */
const easeOut = (t: number): number => 1 - Math.pow(1 - t, 3);

/**
 * Counts up (or down) to `value` on change. Uses a JS rAF loop — cheap for a
 * single headline figure and avoids cross-thread text updates.
 */
export const AnimatedNumber: React.FC<AnimatedNumberProps> = ({
  value,
  format,
  duration = 650,
  ...textProps
}) => {
  const [display, setDisplay] = useState(value);
  const fromRef = useRef(value);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const from = fromRef.current;
    const to = value;
    const start = Date.now();

    const tick = () => {
      const elapsed = Date.now() - start;
      const progress = Math.min(elapsed / duration, 1);
      const current = from + (to - from) * easeOut(progress);
      setDisplay(current);
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        fromRef.current = to;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [value, duration]);

  return <Text {...textProps}>{format(display)}</Text>;
};

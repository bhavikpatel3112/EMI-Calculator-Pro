import {useEffect, useState} from 'react';

/**
 * Flips to true after the first commit. Handy for triggering entrance
 * animations only once a screen is actually on-screen.
 */
export const useMounted = (delay = 0): boolean => {
  const [mounted, setMounted] = useState(delay === 0);
  useEffect(() => {
    if (delay === 0) {
      return;
    }
    const timer = setTimeout(() => setMounted(true), delay);
    return () => clearTimeout(timer);
  }, [delay]);
  return mounted;
};

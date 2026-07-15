import BootSplash from 'react-native-bootsplash';

/**
 * Hides the native splash (react-native-bootsplash) with a fade so it blends
 * into the JS splash screen, which shows the same brand badge in the same spot.
 *
 * Safe to call even if the native module isn't set up yet (e.g. before running
 * the bootsplash generator) — any rejection is swallowed.
 */
export const hideBootSplash = (): void => {
  BootSplash.hide({fade: true}).catch(() => {
    /* no-op: native splash not initialised */
  });
};

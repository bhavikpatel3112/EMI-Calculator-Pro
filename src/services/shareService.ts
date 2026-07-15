import {Platform, Share, ToastAndroid} from 'react-native';
import Clipboard from '@react-native-clipboard/clipboard';

/** Small toast (Android). No-op on other platforms. */
export const notify = (message: string): void => {
  if (Platform.OS === 'android') {
    ToastAndroid.show(message, ToastAndroid.SHORT);
  }
};

/** Opens the native share sheet with the given text. */
export const shareText = async (message: string): Promise<void> => {
  try {
    await Share.share({message});
  } catch {
    notify('Could not open share sheet');
  }
};

/** Copies text to the clipboard and shows a confirmation toast. */
export const copyText = (message: string, confirmation: string): void => {
  Clipboard.setString(message);
  notify(confirmation);
};

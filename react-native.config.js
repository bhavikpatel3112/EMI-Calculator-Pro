/**
 * Fonts from react-native-vector-icons are bundled two ways (either works):
 *  1. `apply from: ".../react-native-vector-icons/fonts.gradle"` in
 *     android/app/build.gradle  (recommended — see README), or
 *  2. running `npx react-native-asset`, which copies the folder below.
 */
module.exports = {
  assets: ['./node_modules/react-native-vector-icons/Fonts'],
};

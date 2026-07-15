/**
 * Babel configuration.
 *
 * Order matters:
 *  - `nativewind/babel` enables Tailwind className support.
 *  - `module-resolver` powers the "@/..." path aliases from tsconfig.
 *  - `react-native-reanimated/plugin` MUST be the last plugin in the list.
 */
module.exports = {
  presets: [
    ['module:@react-native/babel-preset', {jsxImportSource: 'nativewind'}],
    'nativewind/babel',
  ],
  plugins: [
    [
      'module-resolver',
      {
        root: ['./'],
        alias: {
          '@': './src',
          '@components': './src/components',
          '@screens': './src/screens',
          '@constants': './src/constants',
          '@utils': './src/utils',
          '@hooks': './src/hooks',
          '@store': './src/store',
          '@context': './src/context',
          '@types': './src/types',
          '@data': './src/data',
        },
        extensions: ['.js', '.jsx', '.ts', '.tsx', '.json'],
      },
    ],
    'react-native-reanimated/plugin',
  ],
};

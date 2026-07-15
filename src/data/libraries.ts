/** Open-source libraries credited on the About screen. */
export interface LibraryInfo {
  name: string;
  purpose: string;
}

export const libraries: LibraryInfo[] = [
  {name: 'React Native', purpose: 'Core framework'},
  {name: 'React Navigation', purpose: 'Screen navigation'},
  {name: 'NativeWind', purpose: 'Tailwind styling'},
  {name: 'Reanimated', purpose: 'Fluid animations'},
  {name: 'Gesture Handler', purpose: 'Touch gestures'},
  {name: 'react-native-svg', purpose: 'Charts & rings'},
  {name: 'Vector Icons', purpose: 'Iconography'},
  {name: 'Zustand', purpose: 'State management'},
  {name: 'AsyncStorage', purpose: 'Local preferences'},
];

import React from 'react';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {SafeAreaProvider} from 'react-native-safe-area-context';
import {NavigationContainer} from '@react-navigation/native';
import {ThemeProvider, useTheme} from './src/context/ThemeContext';
import {RootNavigator} from './src/navigation/RootNavigator';
import {toNavigationTheme} from './src/constants/theme';

/** Bridges our theme into React Navigation so native chrome matches. */
const ThemedNavigation: React.FC = () => {
  const {theme} = useTheme();
  return (
    <NavigationContainer theme={toNavigationTheme(theme)}>
      <RootNavigator />
    </NavigationContainer>
  );
};

const App: React.FC = () => (
  <GestureHandlerRootView style={{flex: 1}}>
    <SafeAreaProvider>
      <ThemeProvider>
        <ThemedNavigation />
      </ThemeProvider>
    </SafeAreaProvider>
  </GestureHandlerRootView>
);

export default App;

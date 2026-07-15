import React from 'react';
import {StatusBar, View} from 'react-native';
import {Edge, SafeAreaView} from 'react-native-safe-area-context';
import {useTheme} from '../context/ThemeContext';

interface ScreenContainerProps {
  children: React.ReactNode;
  /** Which safe-area edges to pad. Defaults to top + bottom. */
  edges?: Edge[];
  /** Extra classes for the inner content wrapper. */
  className?: string;
}

/**
 * Screen shell: applies the themed canvas background, the correct status-bar
 * style and safe-area insets. Every screen renders inside one of these.
 */
export const ScreenContainer: React.FC<ScreenContainerProps> = ({
  children,
  edges = ['top', 'bottom'],
  className,
}) => {
  const {isDark, theme} = useTheme();

  return (
    <View className="flex-1 bg-canvas dark:bg-canvas-dark">
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.canvas}
        translucent={false}
      />
      <SafeAreaView edges={edges} className={`flex-1 ${className ?? ''}`}>
        {children}
      </SafeAreaView>
    </View>
  );
};

import React from 'react';
import {Platform} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {HomeScreen} from '../screens/HomeScreen';
import {ToolsScreen} from '../screens/ToolsScreen';
import {HistoryScreen} from '../screens/HistoryScreen';
import {SettingsScreen} from '../screens/SettingsScreen';
import {useTheme} from '../context/ThemeContext';
import type {TabParamList} from './types';

const Tab = createBottomTabNavigator<TabParamList>();

// Explicit focused / unfocused glyphs (not every icon has an "-outline" pair).
const ICONS: Record<keyof TabParamList, {on: string; off: string}> = {
  Home: {on: 'calculator-variant', off: 'calculator-variant-outline'},
  Tools: {on: 'toolbox', off: 'toolbox-outline'},
  History: {on: 'history', off: 'history'},
  Settings: {on: 'cog', off: 'cog-outline'},
};

/** Themed bottom-tab bar. Icons swap to filled/outline via the focused state. */
export const TabNavigator: React.FC = () => {
  const {theme} = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textMuted,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.border,
          borderTopWidth: 1,
          height: Platform.OS === 'ios' ? 84 : 64,
          paddingBottom: Platform.OS === 'ios' ? 24 : 8,
          paddingTop: 8,
        },
        tabBarLabelStyle: {fontSize: 11, fontWeight: '600'},
        tabBarIcon: ({color, focused, size}) => (
          <MaterialCommunityIcons
            name={focused ? ICONS[route.name].on : ICONS[route.name].off}
            size={size ?? 24}
            color={color}
          />
        ),
      })}>
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Tools" component={ToolsScreen} />
      <Tab.Screen name="History" component={HistoryScreen} />
      <Tab.Screen name="Settings" component={SettingsScreen} />
    </Tab.Navigator>
  );
};

/**
 * @format
 * Entry point. `gesture-handler` MUST be imported first, and the compiled
 * Tailwind stylesheet (global.css) is registered before the app renders.
 */
import 'react-native-gesture-handler';
import './global.css';
// Enables Tailwind `className` on Reanimated primitives (Animated.View, etc.).
import './src/styles/animatedInterop';

import {AppRegistry} from 'react-native';
import App from './App';
import {name as appName} from './app.json';

AppRegistry.registerComponent(appName, () => App);

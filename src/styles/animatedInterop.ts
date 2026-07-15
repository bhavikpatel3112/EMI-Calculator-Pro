import Animated from 'react-native-reanimated';
import {cssInterop} from 'nativewind';

/**
 * NativeWind maps `className` -> `style` for React Native's core components out
 * of the box, but NOT for Reanimated's animated primitives. We register the
 * interop here so components can freely use `className` on `Animated.View`,
 * `Animated.ScrollView`, etc. Import this once, before the app renders.
 */
cssInterop(Animated.View, {className: 'style'});
cssInterop(Animated.Text, {className: 'style'});
cssInterop(Animated.ScrollView, {className: 'style'});
cssInterop(Animated.Image, {className: 'style'});

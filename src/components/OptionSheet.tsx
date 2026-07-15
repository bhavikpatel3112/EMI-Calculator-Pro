import React from 'react';
import {Modal, Pressable, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import {useTheme} from '../context/ThemeContext';

export interface SheetOption {
  label: string;
  value: string;
  caption?: string;
  /** Optional leading glyph (emoji or short text like a currency symbol). */
  glyph?: string;
}

interface OptionSheetProps {
  visible: boolean;
  title: string;
  options: SheetOption[];
  selectedValue: string;
  onSelect: (value: string) => void;
  onClose: () => void;
}

/**
 * Bottom-sheet single-select. Used for currency and other short pick lists.
 * Backdrop tap dismisses; the selected row shows a check.
 */
export const OptionSheet: React.FC<OptionSheetProps> = ({
  visible,
  title,
  options,
  selectedValue,
  onSelect,
  onClose,
}) => {
  const {theme} = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      statusBarTranslucent>
      <Pressable
        className="flex-1 justify-end"
        style={{backgroundColor: theme.colors.overlay}}
        onPress={onClose}>
        {/* Stop propagation so taps inside the sheet don't dismiss it. */}
        <Pressable
          onPress={() => {}}
          className="rounded-t-3xl bg-surface dark:bg-surface-dark px-5 pt-3"
          style={{paddingBottom: insets.bottom + 16}}>
          <View className="items-center mb-2">
            <View className="w-10 h-1.5 rounded-full bg-hairline dark:bg-hairline-dark" />
          </View>
          <Text className="text-lg font-bold text-ink dark:text-ink-dark mb-3">
            {title}
          </Text>

          {options.map(option => {
            const selected = option.value === selectedValue;
            return (
              <Pressable
                key={option.value}
                onPress={() => {
                  onSelect(option.value);
                  onClose();
                }}
                accessibilityRole="button"
                accessibilityState={{selected}}
                className={`flex-row items-center rounded-2xl px-4 py-3.5 mb-2 ${
                  selected
                    ? 'bg-primary-soft dark:bg-surface-dark-alt'
                    : 'bg-surface-alt dark:bg-surface-dark-alt'
                }`}>
                {option.glyph && (
                  <View className="w-9 h-9 rounded-full items-center justify-center bg-surface dark:bg-surface-dark mr-3">
                    <Text className="text-base font-bold text-ink dark:text-ink-dark">
                      {option.glyph}
                    </Text>
                  </View>
                )}
                <View className="flex-1">
                  <Text className="text-base font-semibold text-ink dark:text-ink-dark">
                    {option.label}
                  </Text>
                  {option.caption && (
                    <Text className="text-xs text-ink-muted dark:text-ink-dark-muted">
                      {option.caption}
                    </Text>
                  )}
                </View>
                {selected && (
                  <MaterialCommunityIcons
                    name="check-circle"
                    size={22}
                    color={theme.colors.primary}
                  />
                )}
              </Pressable>
            );
          })}
        </Pressable>
      </Pressable>
    </Modal>
  );
};

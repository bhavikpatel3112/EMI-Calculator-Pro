import React from 'react';
import {Alert, FlatList, View} from 'react-native';
import type {BottomTabScreenProps} from '@react-navigation/bottom-tabs';
import type {CompositeScreenProps} from '@react-navigation/native';
import type {NativeStackScreenProps} from '@react-navigation/native-stack';
import {
  AppHeader,
  EmptyState,
  RecentCalculationCard,
  ScreenContainer,
} from '../components';
import {Icon} from '../components/Icon';
import {Pressable} from 'react-native';
import {useHistoryStore} from '../store/useHistoryStore';
import {useTheme} from '../context/ThemeContext';
import type {RootStackParamList, TabParamList} from '../navigation/types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, 'History'>,
  NativeStackScreenProps<RootStackParamList>
>;

/** Saved calculations & favorites. Tap to reopen, star to favorite, clear all. */
export const HistoryScreen: React.FC<Props> = ({navigation}) => {
  const {theme} = useTheme();
  const calculations = useHistoryStore(s => s.calculations);
  const toggleFavorite = useHistoryStore(s => s.toggleFavorite);
  const clear = useHistoryStore(s => s.clear);

  const confirmClear = () => {
    Alert.alert(
      'Clear history',
      'Remove all saved calculations? This cannot be undone.',
      [
        {text: 'Cancel', style: 'cancel'},
        {text: 'Clear', style: 'destructive', onPress: clear},
      ],
    );
  };

  return (
    <ScreenContainer edges={['top']}>
      <AppHeader
        title="History"
        subtitle={`${calculations.length} saved`}
        large
        right={
          calculations.length > 0 ? (
            <Pressable
              onPress={confirmClear}
              hitSlop={10}
              accessibilityRole="button"
              accessibilityLabel="Clear history"
              className="w-10 h-10 rounded-full items-center justify-center bg-surface dark:bg-surface-dark-alt border border-hairline dark:border-hairline-dark">
              <Icon name="trash-can-outline" size={20} color={theme.colors.danger} />
            </Pressable>
          ) : undefined
        }
      />

      <FlatList
        data={calculations}
        keyExtractor={item => item.id}
        style={{flex: 1}}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{paddingHorizontal: 20, paddingBottom: 24}}
        ListEmptyComponent={
          <View className="mt-16">
            <EmptyState
              icon="history"
              title="No calculations yet"
              message="Calculate an EMI on the Home tab and it will show up here."
            />
          </View>
        }
        renderItem={({item}) => (
          <RecentCalculationCard
            item={item}
            onPress={() =>
              navigation.navigate('Result', {
                input: item.input,
                loanType: item.loanType,
              })
            }
            onToggleFavorite={() => toggleFavorite(item.id)}
          />
        )}
      />
    </ScreenContainer>
  );
};

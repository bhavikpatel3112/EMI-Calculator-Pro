import AsyncStorage from '@react-native-async-storage/async-storage';
import {create} from 'zustand';
import {createJSONStorage, persist} from 'zustand/middleware';
import type {EMIInput, EMIResult, LoanTypeId, SavedCalculation} from '../types';

const MAX_HISTORY = 30;

interface HistoryState {
  calculations: SavedCalculation[];
  add: (entry: {
    input: EMIInput;
    result: EMIResult;
    loanType: LoanTypeId | null;
    currencyCode: string;
  }) => void;
  toggleFavorite: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
}

const createId = (): string =>
  `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

/** Recent calculations + favorites, capped and persisted locally. */
export const useHistoryStore = create<HistoryState>()(
  persist(
    set => ({
      calculations: [],

      add: entry =>
        set(state => {
          const record: SavedCalculation = {
            id: createId(),
            createdAt: Date.now(),
            favorite: false,
            ...entry,
          };
          // Keep favorites plus the most recent entries within the cap.
          const next = [record, ...state.calculations];
          const favorites = next.filter(c => c.favorite);
          const rest = next
            .filter(c => !c.favorite)
            .slice(0, Math.max(MAX_HISTORY - favorites.length, 0));
          return {calculations: [...favorites, ...rest]};
        }),

      toggleFavorite: id =>
        set(state => ({
          calculations: state.calculations.map(c =>
            c.id === id ? {...c, favorite: !c.favorite} : c,
          ),
        })),

      remove: id =>
        set(state => ({
          calculations: state.calculations.filter(c => c.id !== id),
        })),

      clear: () => set({calculations: []}),
    }),
    {
      name: 'ecp.history',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { Term } from '../types';

interface StoreState {
    masteredTerms: Term[];
    userName: string | null;
    isHydrated: boolean;
    markAsRemembered: (term: Term) => void;
    markAsForgot: (id: string) => void;
    setUserName: (name: string) => void;
    setIsHydrated: (state: boolean) => void;
    resetProgress: () => void;
}

export const useStore = create<StoreState>()(
    persist(
        (set) => ({
            masteredTerms: [],
            userName: null,
            isHydrated: false,
            setIsHydrated: (isHydrated) => set({ isHydrated }),
            markAsRemembered: (term) =>
                set((state) => {
                    const exists = state.masteredTerms.some(t => t.id === term.id);
                    if (!exists) {
                        return { masteredTerms: [...state.masteredTerms, term] };
                    }
                    return state;
                }),
            markAsForgot: (id) =>
                set((state) => ({
                    masteredTerms: state.masteredTerms.filter((t) => t.id !== id),
                })),
            setUserName: (name) => set({ userName: name }),
            resetProgress: () => set({ masteredTerms: [], userName: null }),
        }),
        {
            name: 'japanese-learning-storage',
            storage: createJSONStorage(() => AsyncStorage),
            onRehydrateStorage: () => (state) => {
                if (state) {
                    state.setIsHydrated(true);
                }
            }
        }
    )
);

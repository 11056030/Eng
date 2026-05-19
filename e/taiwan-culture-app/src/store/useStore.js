import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useStore = create(
  persist(
    (set) => ({
      hasSeenOnboarding: false,
      setHasSeenOnboarding: (status) => set({ hasSeenOnboarding: status }),
      
      favorites: [],
      toggleFavorite: (foodId) => set((state) => {
        if (state.favorites.includes(foodId)) {
          return { favorites: state.favorites.filter(id => id !== foodId) };
        } else {
          return { favorites: [...state.favorites, foodId] };
        }
      }),

      customList: [],
      addCustomItem: (item) => set((state) => ({ 
        customList: [...state.customList, { id: Date.now().toString(), ...item }] 
      })),
      removeCustomItem: (id) => set((state) => ({
        customList: state.customList.filter(item => item.id !== id)
      })),
    }),
    {
      name: 'taiwan-culture-storage', // key in local storage
    }
  )
);

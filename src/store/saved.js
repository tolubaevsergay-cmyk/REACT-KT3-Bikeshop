import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useSavedStore = create(
  persist(
    (set, get) => ({
      ids: [],
      toggleSaved: (id) => set((state) => {
        const isSaved = state.ids.includes(id);
        return {
          ids: isSaved
            ? state.ids.filter(savedId => savedId !== id)
            : [...state.ids, id]
        };
      }),
    }),
    { name: 'saved-storage' }
  )
);
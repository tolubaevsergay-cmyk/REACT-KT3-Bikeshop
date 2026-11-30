import { create } from 'zustand';
import { persist, subscribeWithSelector } from 'zustand/middleware';
import { useAuthStore } from './auth';

export const useBookingStore = create(
  subscribeWithSelector(
    persist(
      (set, get) => ({
        items: [],

        addBike: (bike) => set((state) => {
          const existing = state.items.find(item => item.id === bike.id);
          if (existing) {
            return {
              items: state.items.map(item =>
                item.id === bike.id ? { ...item, hours: item.hours + 1 } : item
              )
            };
          }
          return {
            items: [...state.items, { ...bike, hours: 1, helmet: false }] 
          };
        }),

        setHours: (id, hours) => set((state) => ({
          items: state.items.map(item =>
            item.id === id ? { ...item, hours: Math.max(1, hours) } : item
          )
        })),

        toggleHelmet: (id) => set((state) => ({
          items: state.items.map(item =>
            item.id === id ? { ...item, helmet: !item.helmet } : item
          )
        })),

        removeBike: (id) => set((state) => ({
          items: state.items.filter(item => item.id !== id)
        })),

        clear: () => set({ items: [] }),

        getFinalTotal: () => {
          const { items } = get();
          const total = items.reduce((sum, item) => sum + item.pricePerHour * item.hours, 0);
          const { isAuth } = useAuthStore.getState();
          return isAuth ? total * 0.9 : total;
        },
      }),
      {
        name: 'bike-storage', 
        version: 2,           
        partialize: (state) => ({ 
          items: state.items,
        }),
        migrate: (persistedState, version) => {
          if (!persistedState || !persistedState.items) {
            return { items: [] };
          }
          if (version === 1) {
            return {
              ...persistedState,
              items: persistedState.items.map(item => ({
                ...item,
                helmet: item.helmet ?? false
              }))
            };
          }
          return persistedState;
        }
      }
    )
  )
);
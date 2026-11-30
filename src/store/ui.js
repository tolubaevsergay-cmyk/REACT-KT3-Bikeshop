import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useUIStore = create(
  persist(
    (set, get) => ({
      submitBooking: 'idle',
      
      setStatus: (status) => set({ submitBooking: status }),
      
      isButtonDisabled: () => get().submitBooking === 'loading',
      
      resetStatus: () => set({ submitBooking: 'idle' }),
    }),
    {
      name: 'ui-storage',
      version: 1,
      merge: (persistedState, currentState) => {
        const saved = persistedState || {};
        let status = saved.submitBooking;
        if (status === 'error' || status === 'loading') {
          status = 'idle';
        }
        return {
          ...currentState,
          ...saved,
          submitBooking: status || 'idle',
        };
      },
    }
  )
);
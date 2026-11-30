import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set) => ({
      isAuth: false,
      user: null,
      login: () => set({ isAuth: true, user: { name: 'Гость' } }),
      logout: () => set({ isAuth: false, user: null }),
    }),
    { name: 'auth-storage' }
  )
);

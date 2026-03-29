import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { mockUser } from '../data/mockUser';

const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,

      login: (email, password) => {
        // Demo: accept mock credentials OR any valid-looking credentials
        if (
          (email === mockUser.email && password === mockUser.password) ||
          (email.includes('@') && password.length >= 8)
        ) {
          set({ user: { ...mockUser, email }, isAuthenticated: true });
          return { success: true };
        }
        return { success: false, error: 'Invalid email or password' };
      },

      register: (data) => {
        // Demo: always succeed registration
        const newUser = {
          ...mockUser,
          email: data.email,
          id: 'usr_' + Date.now(),
          created_at: new Date().toISOString().split('T')[0],
        };
        set({ user: newUser, isAuthenticated: true });
        return { success: true };
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      },
    }),
    {
      name: 'govconnect-auth',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

export default useAuthStore;

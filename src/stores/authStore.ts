import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
}

interface AuthState {
  user: User | null;
  isLoggedIn: boolean;
  isFirstLaunch: boolean;
  login: (credentials: any) => Promise<void>;
  logout: () => void;
  register: (data: any) => Promise<void>;
  completeOnboarding: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isLoggedIn: false,
      isFirstLaunch: true,
      login: async (credentials) => {
        // Mock login
        await new Promise(resolve => setTimeout(resolve, 1000));
        set({
          user: { id: '1', name: 'Nguyễn Văn Nông', email: credentials.email || 'nongdan@example.com' },
          isLoggedIn: true
        });
      },
      logout: () => set({ user: null, isLoggedIn: false }),
      register: async (data) => {
        // Mock register
        await new Promise(resolve => setTimeout(resolve, 1000));
        set({
          user: { id: '1', name: data.name, email: data.email },
          isLoggedIn: true
        });
      },
      completeOnboarding: () => set({ isFirstLaunch: false }),
    }),
    {
      name: 'auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

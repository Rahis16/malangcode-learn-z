import { create } from 'zustand';
import { privateApi, registerSessionExpiredCallback } from '../interceptor/axios';

interface UserProfile {
  id: string;
  email: string;
  name?: string;
  avatar_url?: string;
  contact?: string;
  hobbies?: string[];
  level?: string;
}

interface AuthState {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setAuth: (user: UserProfile) => void;
  clearAuth: () => void;
  checkAuthStatus: () => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (profileData: { name?: string; contact?: string; hobbies?: string[]; level?: string }) => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true, // Starts as true so the app can verify cookies first

  // Manually set authentication state (e.g., after successful login)
  setAuth: (user) => set({ user, isAuthenticated: true, isLoading: false }),

  // Clear state completely on logout
  clearAuth: () => set({ user: null, isAuthenticated: false, isLoading: false }),

  // 🚪 Logout: hit backend to clear secure cookies, then clear local state
  logout: async () => {
    try {
      await privateApi.post('/auth/logout');
    } catch (error) {
      console.error('Error logging out on backend:', error);
    } finally {
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },

  // 📝 Update Profile: hit backend to save changes, then update client-state
  updateProfile: async (profileData) => {
    try {
      const response = await privateApi.post('/auth/profile', profileData);
      if (response.data?.user) {
        set({ user: response.data.user });
      }
    } catch (error) {
      console.error('Error updating profile on backend:', error);
      throw error;
    }
  },

  // 🔄 App Boot Check: Asks the backend if the active cookies are valid
  checkAuthStatus: async () => {
    try {
      set({ isLoading: true });
      
      // Make a request using our secure privateApi instance
      const response = await privateApi.get('/auth/profile'); 
      
      set({ 
        user: response.data.user, 
        isAuthenticated: true, 
        isLoading: false 
      });
    } catch (error) {
      // If the cookie is invalid or missing, clear the UI auth state gracefully
      set({ user: null, isAuthenticated: false, isLoading: false });
    }
  },
}));

// Register callback to clear local state when the session is completely expired (e.g., refresh fails)
registerSessionExpiredCallback(() => {
  useAuthStore.getState().clearAuth();
});

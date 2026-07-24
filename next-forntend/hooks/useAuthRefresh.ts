import { useEffect } from 'react';
import axios from 'axios';
import { useAuthStore } from '../store/authStore';

const refreshApi = axios.create({
  baseURL: 'http://localhost:5000/api',
  withCredentials: true,
});
refreshApi.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';

export const useAuthRefresh = (isAuthenticated: boolean) => {
  const clearAuth = useAuthStore((state) => state.clearAuth);

  useEffect(() => {
    if (!isAuthenticated) return;

    let refreshTimeout: ReturnType<typeof setTimeout>;

    const runSilentRefresh = async () => {
      try {
        console.log('🔄 Performing scheduled background token refresh...');
        await refreshApi.post('/auth/refresh');
        
        // Schedule the *next* refresh in 58 minutes
        setupTimer();
      } catch (err) {
        console.error('Failed to automatically refresh session:', err);
        clearAuth();
      }
    };

    const setupTimer = () => {
      const nextRefreshInterval = 58 * 60 * 1000; // 58 minutes
      refreshTimeout = setTimeout(runSilentRefresh, nextRefreshInterval);
    };

    // Start the 58-minute background timer
    setupTimer();

    return () => {
      if (refreshTimeout) clearTimeout(refreshTimeout);
    };
  }, [isAuthenticated, clearAuth]);
};

import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api';

// ----------------------------------------------------
// 1. PUBLIC API INSTANCE
// For public endpoints (e.g., viewing public landing data)
// ----------------------------------------------------
export const publicApi = axios.create({
  baseURL: BASE_URL,
});

// ----------------------------------------------------
// 2. REFRESH API INSTANCE
// Isolated specifically for the refresh loop to prevent interceptor loops
// ----------------------------------------------------
export const refreshApi = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
});
refreshApi.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';

// ----------------------------------------------------
// 3. SECURE PRIVATE API INSTANCE
// For routes that require authentication & CSRF protection
// ----------------------------------------------------
export const privateApi = axios.create({
  baseURL: BASE_URL,
  withCredentials: true, // ⚡ Sends HttpOnly cookies across origins
});

// Apply global CSRF header protection automatically to all secure requests
privateApi.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';

let onSessionExpiredCallback: (() => void) | null = null;

export const registerSessionExpiredCallback = (callback: () => void) => {
  onSessionExpiredCallback = callback;
};

// --- AUTH REFRESH INTERCEPTOR LOGIC ---
// This catches 401 errors, silently grabs a new cookie, and retries the failed request.
privateApi.interceptors.response.use(
  (response) => response, // Pass successful responses straight through
  async (error) => {
    const originalRequest = error.config;

    // If the server returns 401 (Expired) and we haven't tried refreshing yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Hit our silent backend refresh endpoint
        await refreshApi.post('/auth/refresh');

        // Retry the original request that failed now that cookies are updated
        return privateApi(originalRequest);
      } catch (refreshError) {
        // Refresh token is also dead or missing -> Clear local state and boot them to login
        console.error('Session completely expired. Clearing client session...');
        if (onSessionExpiredCallback) {
          onSessionExpiredCallback();
        }
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

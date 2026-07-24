'use client';

import React, { useEffect, useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { useThemeStore } from '../store/themeStore';
import { useAuthRefresh } from '../hooks/useAuthRefresh';
import { usePathname, useRouter } from 'next/navigation';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading, checkAuthStatus } = useAuthStore();
  const router = useRouter();
  const pathname = usePathname();
  const [isMounted, setIsMounted] = useState(false);

  // 1. Initialize theme from localStorage on client mount to avoid hydration mismatch
  useEffect(() => {
    setIsMounted(true);
    const savedTheme = localStorage.getItem('theme');
    const initialTheme = (savedTheme === 'light' || savedTheme === 'dark' || savedTheme === 'brand' || savedTheme === 'glass')
      ? savedTheme
      : 'dark';
    useThemeStore.setState({ theme: initialTheme });
    document.documentElement.classList.remove('light', 'dark', 'brand', 'glass');
    document.documentElement.classList.add(initialTheme);
  }, []);

  // 2. Check auth status on boot
  useEffect(() => {
    checkAuthStatus();
  }, [checkAuthStatus]);

  // 3. Active background refresh
  useAuthRefresh(isAuthenticated);

  // 4. Handle route guarding
  useEffect(() => {
    if (isLoading || !isMounted) return;

    const isDashboardRoute = pathname?.startsWith('/dashboard');
    const isLoginRoute = pathname === '/login';
    const isHomeRoute = pathname === '/';

    if (!isAuthenticated && isDashboardRoute) {
      router.replace('/login');
    } else if (isAuthenticated && (isLoginRoute || isHomeRoute)) {
      router.replace('/dashboard');
    }
  }, [isAuthenticated, isLoading, pathname, router, isMounted]);

  // Prevent UI flashes or access to guarded pages while loading
  if (isLoading || !isMounted) {
    return (
      <div className="flex justify-center items-center h-screen w-screen font-sans bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-400">
        <div className="text-center">
          <div className="mb-4 font-bold animate-pulse text-indigo-500">🔄 Verifying Secure Session...</div>
          <div className="text-xs text-slate-400">Please wait a moment</div>
        </div>
      </div>
    );
  }

  // Double check client-side rendering guard to avoid rendering children before router redirection is resolved
  const isDashboardRoute = pathname?.startsWith('/dashboard');
  const isLoginRoute = pathname === '/login';
  const isHomeRoute = pathname === '/';

  if (!isAuthenticated && isDashboardRoute) {
    return null;
  }
  if (isAuthenticated && (isLoginRoute || isHomeRoute)) {
    return null;
  }

  return <>{children}</>;
}

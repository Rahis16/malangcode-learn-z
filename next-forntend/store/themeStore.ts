import { create } from 'zustand';

export type ThemeType = 'light' | 'dark' | 'brand' | 'glass';

interface ThemeState {
  theme: ThemeType;
  setTheme: (theme: ThemeType) => void;
}

export const useThemeStore = create<ThemeState>((set) => {
  return {
    theme: 'dark', // Default theme on server / initial mount
    setTheme: (theme) => {
      set({ theme });
      if (typeof window !== 'undefined') {
        localStorage.setItem('theme', theme);
        // Remove all theme classes to prevent mixing styles
        document.documentElement.classList.remove('light', 'dark', 'brand', 'glass');
        // Apply the newly selected theme class
        document.documentElement.classList.add(theme);
      }
    },
  };
});

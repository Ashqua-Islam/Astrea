'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark' | 'auto';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  resolvedTheme: 'light' | 'dark';
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('dark');
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>('dark');
  const [mounted, setMounted] = useState(false);

  // Initialize theme from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('astraea-theme') as Theme | null;
    const initialTheme = stored || 'dark';
    setThemeState(initialTheme);

    // Apply theme
    applyTheme(initialTheme);
    setMounted(true);
  }, []);

  // Handle theme changes
  const setTheme = (newTheme: Theme) => {
    setThemeState(newTheme);
    localStorage.setItem('astraea-theme', newTheme);
    applyTheme(newTheme);
  };

  const applyTheme = (t: Theme) => {
    const html = document.documentElement;

    if (t === 'auto') {
      const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const resolved = isDark ? 'dark' : 'light';
      setResolvedTheme(resolved);
      html.classList.remove('light', 'dark');
      html.classList.add(resolved);
    } else {
      setResolvedTheme(t);
      html.classList.remove('light', 'dark');
      html.classList.add(t);
    }
  };

  // Listen for system theme changes
  useEffect(() => {
    if (theme !== 'auto') return;

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handler = () => {
      applyTheme('auto');
    };

    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, [theme]);

  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <ThemeContext.Provider
      value={{
        theme,
        setTheme,
        resolvedTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}

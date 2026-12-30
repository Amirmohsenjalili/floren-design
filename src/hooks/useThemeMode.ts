import { useCallback, useContext } from 'react';
import { ThemeModeContext } from '@/app/providers/ThemeModeContext';

export function useThemeMode() {
  const context = useContext(ThemeModeContext);

  if (!context) {
    throw new Error('useThemeMode must be used within ThemeProvider');
  }

  const { mode, preference, setPreference, resolvedMode } = context;

  const toggleTheme = useCallback(() => {
    setPreference(resolvedMode === 'light' ? 'dark' : 'light');
  }, [resolvedMode, setPreference]);

  return {
    mode,
    preference,
    resolvedMode,
    setPreference,
    toggleTheme,
    isDark: resolvedMode === 'dark',
  };
}

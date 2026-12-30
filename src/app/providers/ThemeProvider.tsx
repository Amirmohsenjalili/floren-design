import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import { prefixer } from 'stylis';
import rtlPlugin from 'stylis-plugin-rtl';
import { CssBaseline, ThemeProvider as MuiThemeProvider } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { appConfig, type ThemeMode, type ThemePreference } from '@/app/config/appConfig';
import { createAppTheme } from '@/app/theme';
import { getDirection, isAppLanguage } from '@/i18n';
import { readLocalStorage, writeLocalStorage } from '@/utils/storage';
import { ThemeModeContext, type ThemeModeContextValue } from './ThemeModeContext';

const ltrCache = createCache({
  key: 'floren-ltr',
  stylisPlugins: [prefixer],
});

const rtlCache = createCache({
  key: 'floren-rtl',
  stylisPlugins: [prefixer, rtlPlugin],
});

function getSystemMode(): ThemeMode {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return 'light';
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function readStoredPreference(): ThemePreference {
  const stored = readLocalStorage(appConfig.storageKeys.theme);
  if (stored === 'light' || stored === 'dark' || stored === 'system') {
    return stored;
  }
  return appConfig.defaultTheme;
}

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const { i18n } = useTranslation();
  const [preference, setPreferenceState] = useState<ThemePreference>(() => readStoredPreference());
  const [systemMode, setSystemMode] = useState<ThemeMode>(() => getSystemMode());

  const language = isAppLanguage(i18n.language) ? i18n.language : appConfig.defaultLanguage;
  const direction = getDirection(language);
  const resolvedMode = preference === 'system' ? systemMode : preference;

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (event: MediaQueryListEvent) => {
      setSystemMode(event.matches ? 'dark' : 'light');
    };

    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  const setPreference = useCallback((next: ThemePreference) => {
    setPreferenceState(next);
    writeLocalStorage(appConfig.storageKeys.theme, next);
  }, []);

  const theme = useMemo(
    () => createAppTheme(resolvedMode, language, direction),
    [resolvedMode, language, direction],
  );

  const cache = direction === 'rtl' ? rtlCache : ltrCache;

  const contextValue = useMemo<ThemeModeContextValue>(
    () => ({
      mode: resolvedMode,
      preference,
      resolvedMode,
      setPreference,
    }),
    [preference, resolvedMode, setPreference],
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', resolvedMode);
    document.documentElement.style.colorScheme = resolvedMode;
  }, [resolvedMode]);

  return (
    <ThemeModeContext.Provider value={contextValue}>
      <CacheProvider value={cache}>
        <MuiThemeProvider theme={theme}>
          <CssBaseline enableColorScheme />
          {children}
        </MuiThemeProvider>
      </CacheProvider>
    </ThemeModeContext.Provider>
  );
}

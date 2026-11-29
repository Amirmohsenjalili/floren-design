export const appConfig = {
  name: import.meta.env.VITE_APP_NAME || 'Floren Design',
  url: import.meta.env.VITE_APP_URL || 'http://localhost:5173',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || '',
  defaultLanguage: (import.meta.env.VITE_DEFAULT_LANGUAGE || 'fa') as 'fa' | 'en',
  defaultTheme: (import.meta.env.VITE_DEFAULT_THEME || 'light') as 'light' | 'dark' | 'system',
  storageKeys: {
    language: 'floren.language',
    theme: 'floren.theme',
  },
} as const;

export type AppLanguage = 'fa' | 'en';
export type ThemeMode = 'light' | 'dark';
export type ThemePreference = ThemeMode | 'system';

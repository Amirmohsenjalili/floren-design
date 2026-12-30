import { createContext } from 'react';
import type { ThemeMode, ThemePreference } from '@/app/config/appConfig';

export interface ThemeModeContextValue {
  mode: ThemeMode;
  preference: ThemePreference;
  resolvedMode: ThemeMode;
  setPreference: (preference: ThemePreference) => void;
}

export const ThemeModeContext = createContext<ThemeModeContextValue | null>(null);

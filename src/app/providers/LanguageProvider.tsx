import { useEffect, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { appConfig } from '@/app/config/appConfig';
import { getDirection, isAppLanguage } from '@/i18n';
import { ensureLanguageFonts } from '@/styles/fonts';

interface LanguageProviderProps {
  children: ReactNode;
}

/**
 * Keeps document language/direction in sync with i18n.
 * RTL Emotion cache + MUI direction are handled in ThemeProvider.
 */
export function LanguageProvider({ children }: LanguageProviderProps) {
  const { i18n } = useTranslation();

  useEffect(() => {
    const language = isAppLanguage(i18n.language) ? i18n.language : appConfig.defaultLanguage;
    const direction = getDirection(language);

    document.documentElement.lang = language === 'fa' ? 'fa-IR' : 'en-US';
    document.documentElement.dir = direction;
    window.localStorage.setItem(appConfig.storageKeys.language, language);
    ensureLanguageFonts(language);
  }, [i18n.language]);

  return children;
}

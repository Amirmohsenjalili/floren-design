import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { appConfig, type AppLanguage } from '@/app/config/appConfig';
import { getDirection, isAppLanguage, LANGUAGE_META } from '@/i18n';

export function useLanguage() {
  const { i18n, t } = useTranslation();

  const language: AppLanguage = isAppLanguage(i18n.language)
    ? i18n.language
    : appConfig.defaultLanguage;

  const direction = getDirection(language);
  const meta = LANGUAGE_META[language];

  const setLanguage = useCallback(
    async (next: AppLanguage) => {
      await i18n.changeLanguage(next);
      window.localStorage.setItem(appConfig.storageKeys.language, next);
    },
    [i18n],
  );

  const toggleLanguage = useCallback(async () => {
    await setLanguage(language === 'fa' ? 'en' : 'fa');
  }, [language, setLanguage]);

  return {
    language,
    direction,
    meta,
    setLanguage,
    toggleLanguage,
    t,
  };
}

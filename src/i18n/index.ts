import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { appConfig } from '@/app/config/appConfig';
import { isAppLanguage } from './config';
import enCommon from './locales/en/common.json';
import faCommon from './locales/fa/common.json';

function resolveInitialLanguage() {
  if (typeof window !== 'undefined') {
    const stored = window.localStorage.getItem(appConfig.storageKeys.language);
    if (isAppLanguage(stored)) {
      return stored;
    }
  }
  return appConfig.defaultLanguage;
}

void i18n.use(initReactI18next).init({
  resources: {
    en: { common: enCommon },
    fa: { common: faCommon },
  },
  lng: resolveInitialLanguage(),
  fallbackLng: 'en',
  defaultNS: 'common',
  ns: ['common'],
  interpolation: {
    escapeValue: false,
  },
  returnNull: false,
});

export default i18n;
export { LANGUAGE_META, SUPPORTED_LANGUAGES, getDirection, isAppLanguage } from './config';

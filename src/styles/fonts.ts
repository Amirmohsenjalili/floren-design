import type { AppLanguage } from '@/app/config/appConfig';
import './fonts.css';

const JOST_STYLESHEET_ID = 'floren-jost-fonts';

/** Load the English display face only when that language is active. */
export function ensureLanguageFonts(language: AppLanguage) {
  if (language !== 'en' || typeof document === 'undefined') {
    return;
  }

  if (document.getElementById(JOST_STYLESHEET_ID)) {
    return;
  }

  const link = document.createElement('link');
  link.id = JOST_STYLESHEET_ID;
  link.rel = 'stylesheet';
  link.href = '/fonts/jost.css';
  document.head.appendChild(link);
}

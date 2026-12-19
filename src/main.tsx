import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@/i18n';
import { ensureLanguageFonts } from '@/styles/fonts';
import '@/styles/reset.css';
import '@/styles/global.css';
import { App } from '@/app/App';
import { appConfig } from '@/app/config/appConfig';
import { isAppLanguage } from '@/i18n';

const storedLanguage = window.localStorage.getItem(appConfig.storageKeys.language);
ensureLanguageFonts(isAppLanguage(storedLanguage) ? storedLanguage : appConfig.defaultLanguage);

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element #root not found');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

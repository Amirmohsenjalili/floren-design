import type enCommon from '@/i18n/locales/en/common.json';
import type enHome from '@/i18n/locales/en/home.json';

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'common';
    resources: {
      common: typeof enCommon;
      home: typeof enHome;
    };
  }
}

export {};

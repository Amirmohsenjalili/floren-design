import type { AppLanguage } from '@/app/config/appConfig';

export const SUPPORTED_LANGUAGES = ['fa', 'en'] as const;

export const LANGUAGE_META: Record<
  AppLanguage,
  { label: string; nativeLabel: string; direction: 'rtl' | 'ltr'; locale: string }
> = {
  fa: {
    label: 'Persian',
    nativeLabel: 'فارسی',
    direction: 'rtl',
    locale: 'fa-IR',
  },
  en: {
    label: 'English',
    nativeLabel: 'English',
    direction: 'ltr',
    locale: 'en-US',
  },
};

export function isAppLanguage(value: string | null | undefined): value is AppLanguage {
  return value === 'fa' || value === 'en';
}

export function getDirection(language: AppLanguage): 'rtl' | 'ltr' {
  return LANGUAGE_META[language].direction;
}

import type { TypographyVariantsOptions } from '@mui/material/styles';
import { fontFamilies } from './tokens';
import type { AppLanguage } from '@/app/config/appConfig';

export function createTypography(language: AppLanguage): TypographyVariantsOptions {
  const isFa = language === 'fa';
  const display = isFa ? fontFamilies.displayFa : fontFamilies.displayEn;
  const body = isFa ? fontFamilies.bodyFa : fontFamilies.bodyEn;

  return {
    fontFamily: body,
    fontWeightLight: 300,
    fontWeightRegular: 400,
    fontWeightMedium: 500,
    fontWeightBold: 600,
    h1: {
      fontFamily: display,
      fontWeight: isFa ? 500 : 400,
      fontSize: 'clamp(2.25rem, 4.4vw, 4.25rem)',
      lineHeight: isFa ? 1.2 : 1.08,
      letterSpacing: isFa ? '0' : '-0.02em',
    },
    h2: {
      fontFamily: display,
      fontWeight: isFa ? 500 : 400,
      fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)',
      lineHeight: 1.2,
      letterSpacing: isFa ? '0' : '-0.015em',
    },
    h3: {
      fontFamily: display,
      fontWeight: isFa ? 500 : 400,
      fontSize: 'clamp(1.375rem, 2.2vw, 2rem)',
      lineHeight: 1.3,
    },
    h4: {
      fontFamily: display,
      fontWeight: isFa ? 500 : 400,
      fontSize: 'clamp(1.25rem, 1.8vw, 1.5rem)',
      lineHeight: 1.35,
    },
    h5: {
      fontFamily: display,
      fontWeight: 500,
      fontSize: '1.25rem',
      lineHeight: 1.4,
    },
    h6: {
      fontFamily: display,
      fontWeight: 500,
      fontSize: '1.125rem',
      lineHeight: 1.45,
    },
    subtitle1: {
      fontFamily: body,
      fontWeight: 400,
      fontSize: '1.0625rem',
      lineHeight: 1.7,
      letterSpacing: isFa ? '0' : '0.01em',
    },
    subtitle2: {
      fontFamily: body,
      fontWeight: 500,
      fontSize: '0.9375rem',
      lineHeight: 1.55,
      letterSpacing: isFa ? '0' : '0.02em',
    },
    body1: {
      fontFamily: body,
      fontWeight: 400,
      fontSize: '1rem',
      lineHeight: 1.75,
    },
    body2: {
      fontFamily: body,
      fontWeight: 400,
      fontSize: '0.9375rem',
      lineHeight: 1.7,
    },
    button: {
      fontFamily: body,
      fontWeight: 500,
      fontSize: '0.875rem',
      lineHeight: 1.4,
      letterSpacing: isFa ? '0' : '0.06em',
      textTransform: isFa ? 'none' : 'uppercase',
    },
    caption: {
      fontFamily: body,
      fontWeight: 400,
      fontSize: '0.75rem',
      lineHeight: 1.55,
      letterSpacing: isFa ? '0' : '0.04em',
    },
    overline: {
      fontFamily: body,
      fontWeight: 500,
      fontSize: '0.75rem',
      lineHeight: 1.5,
      letterSpacing: isFa ? '0.04em' : '0.1em',
      textTransform: isFa ? 'none' : 'uppercase',
    },
  };
}

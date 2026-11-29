import type { Theme, TypographyVariantsOptions } from '@mui/material/styles';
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
      fontWeight: isFa ? 500 : 300,
      fontSize: 'clamp(2.75rem, 6vw, 7rem)',
      lineHeight: 1.05,
      letterSpacing: isFa ? '0' : '-0.02em',
    },
    h2: {
      fontFamily: display,
      fontWeight: isFa ? 500 : 300,
      fontSize: 'clamp(2rem, 4vw, 3.5rem)',
      lineHeight: 1.15,
      letterSpacing: isFa ? '0' : '-0.015em',
    },
    h3: {
      fontFamily: display,
      fontWeight: isFa ? 500 : 400,
      fontSize: 'clamp(1.5rem, 2.5vw, 2.25rem)',
      lineHeight: 1.25,
    },
    h4: {
      fontFamily: display,
      fontWeight: isFa ? 500 : 400,
      fontSize: 'clamp(1.25rem, 2vw, 1.75rem)',
      lineHeight: 1.3,
    },
    h5: {
      fontFamily: display,
      fontWeight: 500,
      fontSize: '1.25rem',
      lineHeight: 1.35,
    },
    h6: {
      fontFamily: display,
      fontWeight: 500,
      fontSize: '1.125rem',
      lineHeight: 1.4,
    },
    subtitle1: {
      fontFamily: body,
      fontWeight: 400,
      fontSize: '1.0625rem',
      lineHeight: 1.6,
      letterSpacing: isFa ? '0' : '0.01em',
    },
    subtitle2: {
      fontFamily: body,
      fontWeight: 500,
      fontSize: '0.9375rem',
      lineHeight: 1.5,
      letterSpacing: isFa ? '0' : '0.02em',
    },
    body1: {
      fontFamily: body,
      fontWeight: 400,
      fontSize: '1rem',
      lineHeight: 1.7,
    },
    body2: {
      fontFamily: body,
      fontWeight: 400,
      fontSize: '0.875rem',
      lineHeight: 1.65,
    },
    button: {
      fontFamily: body,
      fontWeight: 500,
      fontSize: '0.8125rem',
      lineHeight: 1.4,
      letterSpacing: isFa ? '0' : '0.08em',
      textTransform: isFa ? 'none' : 'uppercase',
    },
    caption: {
      fontFamily: body,
      fontWeight: 400,
      fontSize: '0.75rem',
      lineHeight: 1.5,
      letterSpacing: isFa ? '0' : '0.04em',
    },
    overline: {
      fontFamily: body,
      fontWeight: 500,
      fontSize: '0.6875rem',
      lineHeight: 1.5,
      letterSpacing: isFa ? '0.04em' : '0.12em',
      textTransform: isFa ? 'none' : 'uppercase',
    },
  };
}

/** Navigation label style — use via theme.typography or sx */
export function getNavTypography(theme: Theme) {
  return {
    fontFamily: theme.typography.fontFamily,
    fontWeight: 400,
    fontSize: '0.6875rem',
    letterSpacing: theme.direction === 'rtl' ? '0' : '0.14em',
    textTransform: theme.direction === 'rtl' ? ('none' as const) : ('uppercase' as const),
  };
}

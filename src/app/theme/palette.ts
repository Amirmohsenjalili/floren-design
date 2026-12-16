import type { PaletteOptions } from '@mui/material/styles';
import { brandColors, darkBrandColors } from './tokens';

export const lightPalette: PaletteOptions = {
  mode: 'light',
  primary: {
    main: brandColors.olive,
    dark: brandColors.oliveDeep,
    light: brandColors.oliveSoft,
    contrastText: brandColors.ivory,
  },
  secondary: {
    main: brandColors.peach,
    dark: '#A9764F',
    light: brandColors.blush,
    lightBg: brandColors.blushBg,
    contrastText: brandColors.oliveDeep,
  },
  background: {
    default: brandColors.ivory,
    paper: brandColors.ivoryWarm,
  },
  text: {
    primary: brandColors.oliveDeep,
    secondary: brandColors.oliveSoft,
    disabled: `${brandColors.oliveSoft}99`,
  },
  divider: `${brandColors.olive}26`,
  info: {
    main: brandColors.mist,
    contrastText: brandColors.oliveDeep,
  },
  success: {
    main: brandColors.oliveMid,
    contrastText: brandColors.ivory,
  },
  warning: {
    main: brandColors.peach,
    contrastText: brandColors.oliveDeep,
  },
  error: {
    main: '#9B4A3C',
    contrastText: brandColors.ivory,
  },
};

export const darkPalette: PaletteOptions = {
  mode: 'dark',
  primary: {
    main: darkBrandColors.oliveSoft,
    dark: darkBrandColors.oliveMid,
    light: darkBrandColors.olive,
    contrastText: darkBrandColors.background,
  },
  secondary: {
    main: darkBrandColors.peach,
    dark: brandColors.peach,
    light: darkBrandColors.blush,
    lightBg: darkBrandColors.blushBg,
    contrastText: darkBrandColors.background,
  },
  background: {
    default: darkBrandColors.background,
    paper: darkBrandColors.surface,
  },
  text: {
    primary: darkBrandColors.oliveDeep,
    secondary: darkBrandColors.oliveSoft,
    disabled: `${darkBrandColors.oliveSoft}99`,
  },
  divider: `${darkBrandColors.olive}33`,
  info: {
    main: darkBrandColors.mist,
    contrastText: darkBrandColors.background,
  },
  success: {
    main: darkBrandColors.oliveMid,
    contrastText: darkBrandColors.background,
  },
  warning: {
    main: darkBrandColors.peach,
    contrastText: darkBrandColors.background,
  },
  error: {
    main: '#E08A7A',
    contrastText: darkBrandColors.background,
  },
};

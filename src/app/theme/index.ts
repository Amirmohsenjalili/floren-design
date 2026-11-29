import type { Direction } from '@mui/material/styles';
import type { AppLanguage, ThemeMode } from '@/app/config/appConfig';
import { createLightTheme } from './themes/lightTheme';
import { createDarkTheme } from './themes/darkTheme';

export { brandColors, darkBrandColors, fontFamilies, radii, spacing, zIndex } from './tokens';
export { layout } from './layout';
export { lightPalette, darkPalette } from './palette';
export { createTypography, getNavTypography } from './typography';

export function createAppTheme(mode: ThemeMode, language: AppLanguage, direction: Direction) {
  return mode === 'dark'
    ? createDarkTheme(language, direction)
    : createLightTheme(language, direction);
}

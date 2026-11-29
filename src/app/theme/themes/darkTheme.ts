import { createTheme } from '@mui/material/styles';
import type { Direction } from '@mui/material/styles';
import { darkPalette } from '../palette';
import { createTypography } from '../typography';
import { createComponentOverrides } from '../components';
import { radii, spacing, darkBrandColors } from '../tokens';
import type { AppLanguage } from '@/app/config/appConfig';

export function createDarkTheme(language: AppLanguage, direction: Direction) {
  return createTheme({
    direction,
    palette: darkPalette,
    typography: createTypography(language),
    spacing: spacing.unit,
    shape: {
      borderRadius: radii.md,
    },
    breakpoints: {
      values: {
        xs: 0,
        sm: 600,
        md: 900,
        lg: 1200,
        xl: 1440,
      },
    },
    components: createComponentOverrides(),
    floren: {
      brand: darkBrandColors,
      radii,
    },
  });
}

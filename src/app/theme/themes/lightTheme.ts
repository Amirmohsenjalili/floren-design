import { createTheme } from '@mui/material/styles';
import type { Direction } from '@mui/material/styles';
import { lightPalette } from '../palette';
import { createTypography } from '../typography';
import { createComponentOverrides } from '../components';
import { radii, spacing, brandColors } from '../tokens';
import type { AppLanguage } from '@/app/config/appConfig';

export function createLightTheme(language: AppLanguage, direction: Direction) {
  return createTheme({
    direction,
    palette: lightPalette,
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
      brand: brandColors,
      radii,
    },
  });
}

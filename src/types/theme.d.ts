import type { brandColors, darkBrandColors, radii } from '@/app/theme/tokens';

type BrandTokens = typeof brandColors | typeof darkBrandColors;
type RadiiTokens = typeof radii;

declare module '@mui/material/styles' {
  interface Theme {
    floren: {
      brand: BrandTokens;
      radii: RadiiTokens;
    };
  }

  interface ThemeOptions {
    floren?: {
      brand?: BrandTokens;
      radii?: RadiiTokens;
    };
  }

  interface PaletteColor {
    lightBg?: string;
  }

  interface SimplePaletteColorOptions {
    lightBg?: string;
  }
}

export {};

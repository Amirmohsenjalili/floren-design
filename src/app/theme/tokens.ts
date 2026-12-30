/**
 * Design tokens sourced from the finalized Pencil design (floren-design.pen).
 * These are the single source of truth for brand colors and shared scales.
 */
export const brandColors = {
  oliveDeep: '#1E2419',
  olive: '#2C3325',
  oliveMid: '#495138',
  oliveSoft: '#6E7659',
  ivory: '#F6F2EA',
  ivoryWarm: '#FBF8F2',
  cream: '#EDE4DC',
  peach: '#D6A183',
  blush: '#E3CDC4',
  blushBg: '#EDE4DC',
  mist: '#C2D0D3',
  white: '#FFFFFF',
  black: '#0B0D0A',
} as const;

export const darkBrandColors = {
  background: '#141710',
  surface: '#1A1F16',
  surfaceElevated: '#232A1E',
  oliveDeep: '#DCE0D4',
  olive: '#C5CBB8',
  oliveMid: '#9AA48A',
  oliveSoft: '#8A9278',
  ivory: '#1A1F16',
  ivoryWarm: '#141710',
  cream: '#2A3124',
  peach: '#E0B295',
  blush: '#C9B0A7',
  blushBg: '#2A3124',
  mist: '#8FA0A4',
  white: '#F6F2EA',
  black: '#0B0D0A',
} as const;

export const spacing = {
  unit: 8,
  section: { xs: 48, sm: 64, md: 96, lg: 120 },
  container: { xs: 20, sm: 32, md: 48, lg: 80 },
} as const;

export const radii = {
  none: 0,
  sm: 2,
  md: 4,
  lg: 8,
  xl: 12,
  pill: 999,
} as const;

export const fontFamilies = {
  /** Clean sans (Donse-like) — no decorative serif / nastaliq display. */
  displayEn: '"Jost", "Helvetica Neue", Arial, sans-serif',
  bodyEn: '"Jost", "Helvetica Neue", Arial, sans-serif',
  displayFa: '"Vazirmatn", Tahoma, sans-serif',
  bodyFa: '"Vazirmatn", Tahoma, sans-serif',
} as const;

export const zIndex = {
  base: 0,
  header: 1100,
  drawer: 1200,
  modal: 1300,
  snackbar: 1400,
  tooltip: 1500,
} as const;

export type BrandColorKey = keyof typeof brandColors;

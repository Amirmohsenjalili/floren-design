/** Canonical production origin — used for SEO, sitemap, and social tags. */
export const SITE_URL = 'https://www.florendesign.ir';

export const SITE_NAME = 'Floren Design';
export const SITE_NAME_FA = 'فلورن دیزاین';
export const SITE_SHORT_NAME = 'Floren';
export const SITE_SHORT_NAME_FA = 'فلورن';

/** Default social / OG image (absolute path on SITE_URL). */
export const SITE_OG_IMAGE = '/home-hero.webp';
export const SITE_OG_IMAGE_WIDTH = 1024;
export const SITE_OG_IMAGE_HEIGHT = 576;
export const SITE_LOGO = '/logo-monogram.webp';

export const SITE_PHONE_E164 = '+98-991-204-4915';
export const SITE_EMAIL = 'amirmohsen.jalili2016@gmail.com';

/** Brand + service keywords for FA/EN discovery. Google ignores the keywords meta tag for ranking; titles, headings, and body copy carry the weight. */
export const SITE_KEYWORDS = [
  'گل آرایی',
  'گل‌آرایی',
  'گل آرایی مدرن',
  'گل‌آرایی مدرن',
  'گل آرایی تهران',
  'گل‌آرایی عروسی',
  'گل آرایی مراسم',
  'فلورن',
  'فلورن دیزاین',
  'سایت فلورن',
  'آتلیه فلورن',
  'گل آرایی فلورن',
  'Floren',
  'Floren Design',
  'florendesign',
  'florendesign.ir',
  'www.florendesign.ir',
  'The Floren Design',
  'floral design',
  'modern floral design',
  'floral arrangement',
  'wedding flowers',
  'event florist',
  'floral design Tehran',
  'wedding flowers Tehran',
  'event florist Tehran',
  'modern floral design Tehran',
].join(', ');

export const SITE_ALTERNATE_NAMES = [
  SITE_NAME_FA,
  SITE_SHORT_NAME,
  SITE_SHORT_NAME_FA,
  'florendesign',
  'florendesign.ir',
  'The Floren Design',
  'آتلیه فلورن',
  'استودیو فلورن دیزاین',
  'استودیو گل‌آرایی فلورن',
] as const;

export const SITE_KNOWS_ABOUT = [
  'گل‌آرایی',
  'گل‌آرایی مدرن',
  'گل‌آرایی عروسی',
  'گل‌آرایی مراسم',
  'طراحی گل',
  'floral design',
  'modern floral design',
  'wedding floral design',
  'event floristry',
  'ceremony flowers',
  SITE_NAME,
  SITE_NAME_FA,
] as const;

/** Canonical production origin — used for SEO, sitemap, and social tags. */
export const SITE_URL = 'https://www.florendesign.ir';

export const SITE_NAME = 'Floren Design';
export const SITE_NAME_FA = 'فلورن دیزاین';

/** Default social / OG image (absolute path on SITE_URL). */
export const SITE_OG_IMAGE = '/home-hero.webp';

/** Brand + local intent keywords (helps brand SERP queries for Floren). */
export const SITE_KEYWORDS = [
  'Floren',
  'Floren Design',
  'florendesign',
  'florendesign.ir',
  'www.florendesign.ir',
  'The Floren Design',
  'فلورن',
  'فلورن دیزاین',
  'سایت فلورن',
  'آتلیه فلورن',
  'گل آرایی فلورن',
  'گل‌آرایی عروسی تهران',
  'گل آرایی مراسم تهران',
  'طراحی گل تهران',
  'floral design Tehran',
  'wedding flowers Tehran',
  'event florist Tehran',
].join(', ');

export const SITE_ALTERNATE_NAMES = [
  SITE_NAME_FA,
  'Floren',
  'florendesign',
  'florendesign.ir',
  'The Floren Design',
  'آتلیه فلورن',
  'استودیو فلورن دیزاین',
] as const;

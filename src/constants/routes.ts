/**
 * Canonical path constants. Prefer these over string literals in links/nav.
 */
export const ROUTES = {
  home: '/',
  portfolio: '/portfolio',
  portfolioDetail: '/portfolio/:slug',
  services: '/services',
  about: '/about',
  contact: '/contact',
} as const;

export function portfolioDetailPath(slug: string) {
  return `/portfolio/${slug}`;
}

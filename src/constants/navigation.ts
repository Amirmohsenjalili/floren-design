import { ROUTES } from './routes';

export interface NavItem {
  key: 'home' | 'work' | 'aboutUs' | 'services';
  path: string;
}

/** Primary nav items from Pencil Nav / Desktop EN & FA */
export const PRIMARY_NAV: NavItem[] = [
  { key: 'home', path: ROUTES.home },
  { key: 'work', path: ROUTES.portfolio },
  { key: 'aboutUs', path: ROUTES.about },
  { key: 'services', path: ROUTES.services },
];

export interface FooterNavItem {
  labelKey:
    | 'footer.selectedWork'
    | 'footer.aboutUs'
    | 'footer.services'
    | 'footer.instagram'
    | 'footer.pinterest';
  path?: string;
  href?: string;
}

export const FOOTER_NAVIGATE: FooterNavItem[] = [
  { labelKey: 'footer.selectedWork', path: ROUTES.portfolio },
  { labelKey: 'footer.aboutUs', path: ROUTES.about },
  { labelKey: 'footer.services', path: ROUTES.services },
];

export const FOOTER_FOLLOW: FooterNavItem[] = [
  { labelKey: 'footer.instagram', href: 'https://instagram.com' },
  { labelKey: 'footer.pinterest', href: 'https://pinterest.com' },
];

export const FOOTER_FOLLOW_MOBILE: FooterNavItem[] = [
  { labelKey: 'footer.instagram', href: 'https://instagram.com' },
  { labelKey: 'footer.pinterest', href: 'https://pinterest.com' },
];

export const FOOTER_NAVIGATE_MOBILE: FooterNavItem[] = [
  { labelKey: 'footer.selectedWork', path: ROUTES.portfolio },
  { labelKey: 'footer.aboutUs', path: ROUTES.about },
  { labelKey: 'footer.services', path: ROUTES.services },
];

export const SOCIAL_LINKS = {
  instagram: 'https://instagram.com',
  pinterest: 'https://pinterest.com',
} as const;

export const CONTACT_INFO = {
  emailAtelier: 'atelier@florendesign.com',
  emailPress: 'press@florendesign.com',
  phoneHref: 'tel:+982122648890',
} as const;

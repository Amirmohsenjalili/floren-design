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
  labelKey: 'footer.selectedWork' | 'footer.aboutUs' | 'footer.services' | 'footer.instagram';
  path?: string;
  href?: string;
}

export const FOOTER_NAVIGATE: FooterNavItem[] = [
  { labelKey: 'footer.selectedWork', path: ROUTES.portfolio },
  { labelKey: 'footer.aboutUs', path: ROUTES.about },
  { labelKey: 'footer.services', path: ROUTES.services },
];

export const FOOTER_FOLLOW: FooterNavItem[] = [
  {
    labelKey: 'footer.instagram',
    href: 'https://www.instagram.com/theflorendesign/',
  },
];

export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/theflorendesign/',
} as const;

export const CONTACT_INFO = {
  emailAtelier: 'amirmohsen.jalili2016@gmail.com',
  emailPress: 'tabatabaei.mona@gmail.com',
  phoneDisplay: '0991 204 4915',
  phoneHref: 'tel:+989912044915',
} as const;

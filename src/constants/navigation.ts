import { ROUTES } from './routes';

export interface NavItem {
  key: 'home' | 'work' | 'aboutUs' | 'services' | 'contact';
  path: string;
}

/** Primary nav items from Pencil Nav / Desktop EN & FA */
export const PRIMARY_NAV: NavItem[] = [
  { key: 'home', path: ROUTES.home },
  { key: 'work', path: ROUTES.portfolio },
  { key: 'aboutUs', path: ROUTES.about },
  { key: 'services', path: ROUTES.services },
  { key: 'contact', path: ROUTES.contact },
];

export interface FooterNavItem {
  labelKey:
    | 'footer.home'
    | 'footer.selectedWork'
    | 'footer.aboutUs'
    | 'footer.services'
    | 'footer.contact'
    | 'footer.instagram';
  path?: string;
  href?: string;
}

export const FOOTER_NAVIGATE: FooterNavItem[] = [
  { labelKey: 'footer.home', path: ROUTES.home },
  { labelKey: 'footer.selectedWork', path: ROUTES.portfolio },
  { labelKey: 'footer.aboutUs', path: ROUTES.about },
  { labelKey: 'footer.services', path: ROUTES.services },
  { labelKey: 'footer.contact', path: ROUTES.contact },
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

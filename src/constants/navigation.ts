import { ROUTES } from './routes';

export interface NavItem {
  key: 'work' | 'studio' | 'services' | 'process' | 'journal';
  path: string;
}

/** Primary nav items from Pencil Nav / Desktop EN & FA */
export const PRIMARY_NAV: NavItem[] = [
  { key: 'work', path: ROUTES.portfolio },
  { key: 'studio', path: ROUTES.about },
  { key: 'services', path: ROUTES.services },
  { key: 'process', path: ROUTES.process },
  { key: 'journal', path: ROUTES.journal },
];

export interface FooterNavItem {
  labelKey:
    | 'footer.selectedWork'
    | 'footer.theStudio'
    | 'footer.services'
    | 'footer.process'
    | 'footer.journal'
    | 'footer.instagram'
    | 'footer.pinterest';
  path?: string;
  href?: string;
}

export const FOOTER_NAVIGATE: FooterNavItem[] = [
  { labelKey: 'footer.selectedWork', path: ROUTES.portfolio },
  { labelKey: 'footer.theStudio', path: ROUTES.about },
  { labelKey: 'footer.services', path: ROUTES.services },
  { labelKey: 'footer.process', path: ROUTES.process },
];

export const FOOTER_FOLLOW: FooterNavItem[] = [
  { labelKey: 'footer.instagram', href: 'https://instagram.com' },
  { labelKey: 'footer.pinterest', href: 'https://pinterest.com' },
  { labelKey: 'footer.journal', path: ROUTES.journal },
];

export const FOOTER_FOLLOW_MOBILE: FooterNavItem[] = [
  { labelKey: 'footer.instagram', href: 'https://instagram.com' },
  { labelKey: 'footer.pinterest', href: 'https://pinterest.com' },
];

export const FOOTER_NAVIGATE_MOBILE: FooterNavItem[] = [
  { labelKey: 'footer.selectedWork', path: ROUTES.portfolio },
  { labelKey: 'footer.theStudio', path: ROUTES.about },
  { labelKey: 'footer.services', path: ROUTES.services },
];

export const SOCIAL_LINKS = {
  instagram: 'https://instagram.com',
  pinterest: 'https://pinterest.com',
} as const;

export const CONTACT_INFO = {
  emailAtelier: 'amirmohsen.jalili2016@gmail.com',
  emailPress: 'tabatabaei.mona@gmail.com',
  phoneHref: 'tel:+982122648890',
} as const;

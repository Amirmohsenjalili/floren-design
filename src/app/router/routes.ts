import { ROUTES } from '@/constants/routes';

export interface AppRouteMeta {
  path: string;
  seoKey:
    | 'home'
    | 'portfolio'
    | 'portfolioDetail'
    | 'services'
    | 'about'
    | 'contact'
    | 'notFound';
  /** Scaffold label key under scaffold.* */
  scaffoldKey: string;
}

export const appRoutes: AppRouteMeta[] = [
  { path: ROUTES.home, seoKey: 'home', scaffoldKey: 'home' },
  { path: ROUTES.portfolio, seoKey: 'portfolio', scaffoldKey: 'portfolio' },
  { path: ROUTES.portfolioDetail, seoKey: 'portfolioDetail', scaffoldKey: 'portfolioDetail' },
  { path: ROUTES.services, seoKey: 'services', scaffoldKey: 'services' },
  { path: ROUTES.about, seoKey: 'about', scaffoldKey: 'about' },
  { path: ROUTES.contact, seoKey: 'contact', scaffoldKey: 'contact' },
];

export { ROUTES };

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { TFunction } from 'i18next';
import { SITE_NAME, SITE_NAME_FA, SITE_OG_IMAGE } from '@/constants/site';
import { getPortfolioProject } from '@/features/portfolio/projects';
import { useLanguage } from '@/hooks';
import { buildJsonLd, type JsonLdPageInput } from '@/seo/buildJsonLd';

const SCRIPT_ID = 'floren-json-ld';

function pageTypeFor(pathname: string): JsonLdPageInput['pageType'] {
  if (pathname === '/about') return 'AboutPage';
  if (pathname === '/contact') return 'ContactPage';
  if (pathname === '/portfolio') return 'CollectionPage';
  if (pathname.startsWith('/portfolio/')) return 'ItemPage';
  return 'WebPage';
}

function seoKeyFor(pathname: string) {
  if (pathname === '/') return 'home';
  if (pathname === '/portfolio') return 'portfolio';
  if (pathname.startsWith('/portfolio/')) return 'portfolioDetail';
  if (pathname === '/services') return 'services';
  if (pathname === '/about') return 'about';
  if (pathname === '/contact') return 'contact';
  return 'notFound';
}

function breadcrumbsFor(
  pathname: string,
  language: 'fa' | 'en',
  t: TFunction,
): JsonLdPageInput['breadcrumbs'] {
  const home = { name: language === 'fa' ? SITE_NAME_FA : SITE_NAME, path: '/' };
  if (pathname === '/') {
    return [home];
  }

  const crumbs = [home];

  if (pathname.startsWith('/portfolio')) {
    crumbs.push({ name: t('nav.work'), path: '/portfolio' });
    const slug = pathname.split('/')[2];
    const project = getPortfolioProject(slug);
    if (project) {
      crumbs.push({
        name: t(`portfolio.gallery.items.${project.id}.title`),
        path: pathname,
      });
    }
    return crumbs;
  }

  if (pathname === '/services') {
    crumbs.push({ name: t('nav.services'), path: '/services' });
  } else if (pathname === '/about') {
    crumbs.push({ name: t('nav.aboutUs'), path: '/about' });
  } else if (pathname === '/contact') {
    crumbs.push({ name: t('nav.contact'), path: '/contact' });
  }

  return crumbs;
}

/** Inject Organization, WebPage, and BreadcrumbList structured data. */
export function JsonLd() {
  const { pathname } = useLocation();
  const { language } = useLanguage();
  const { t } = useTranslation();

  useEffect(() => {
    const seoKey = seoKeyFor(pathname);
    const project = pathname.startsWith('/portfolio/')
      ? getPortfolioProject(pathname.split('/')[2])
      : undefined;
    const title = project
      ? `${t(`portfolio.gallery.items.${project.id}.title`)} | ${t('seo.portfolioDetail.title')}`
      : t(`seo.${seoKey}.title`);
    const description = project
      ? `${t(`portfolio.gallery.items.${project.id}.title`)} — ${t(`portfolio.gallery.items.${project.id}.kind`)}. ${t('seo.portfolioDetail.description')}`
      : t(`seo.${seoKey}.description`);

    const data = buildJsonLd({
      path: pathname,
      title,
      description,
      image: project?.image ?? SITE_OG_IMAGE,
      language,
      breadcrumbs: breadcrumbsFor(pathname, language, t),
      pageType: pageTypeFor(pathname),
    });

    let script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = SCRIPT_ID;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  }, [language, pathname, t]);

  return null;
}

import { useEffect } from 'react';
import {
  SITE_KEYWORDS,
  SITE_NAME,
  SITE_NAME_FA,
  SITE_OG_IMAGE,
  SITE_OG_IMAGE_HEIGHT,
  SITE_OG_IMAGE_WIDTH,
  SITE_URL,
} from '@/constants/site';
import { useLanguage } from './useLanguage';

export interface DocumentMetaOptions {
  title?: string;
  description?: string;
  /** Pathname only, e.g. `/about` — used for canonical + og:url */
  path?: string;
  image?: string;
  noIndex?: boolean;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string, extra?: Record<string, string>) {
  const hreflang = extra?.['hreflang'];
  const selector = hreflang
    ? `link[rel="${rel}"][hreflang="${hreflang}"]`
    : `link[rel="${rel}"]:not([hreflang])`;
  let el = document.head.querySelector(selector) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.rel = rel;
    if (extra) {
      Object.entries(extra).forEach(([k, v]) => el!.setAttribute(k, v));
    }
    document.head.appendChild(el);
  }
  el.href = href;
}

/**
 * SEO helper — title, description, Open Graph, Twitter, canonical, robots.
 */
export function useDocumentMeta({
  title,
  description,
  path = '/',
  image = SITE_OG_IMAGE,
  noIndex = false,
}: DocumentMetaOptions = {}) {
  const { language, direction, meta } = useLanguage();
  const canonical = `${SITE_URL}${path === '/' ? '/' : path}`;
  const absoluteImage = image.startsWith('http') ? image : `${SITE_URL}${image}`;
  const imageAlt = `${SITE_NAME} | ${SITE_NAME_FA}`;

  useEffect(() => {
    document.documentElement.lang = meta.locale;
    document.documentElement.dir = direction;
    document.documentElement.setAttribute('data-language', language);
  }, [direction, language, meta.locale]);

  useEffect(() => {
    if (title) {
      document.title = title;
    }
  }, [title]);

  useEffect(() => {
    if (description) {
      upsertMeta('name', 'description', description);
    }
    upsertMeta('name', 'keywords', SITE_KEYWORDS);
    upsertMeta('name', 'author', SITE_NAME);
    upsertMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large');
    upsertMeta('name', 'googlebot', noIndex ? 'noindex, nofollow' : 'index, follow');
    upsertMeta('name', 'application-name', SITE_NAME);
    upsertMeta('name', 'apple-mobile-web-app-title', SITE_NAME);
    upsertMeta('name', 'format-detection', 'telephone=yes');

    if (title) {
      upsertMeta('property', 'og:title', title);
      upsertMeta('name', 'twitter:title', title);
    }
    if (description) {
      upsertMeta('property', 'og:description', description);
      upsertMeta('name', 'twitter:description', description);
    }

    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:url', canonical);
    upsertMeta('property', 'og:image', absoluteImage);
    upsertMeta('property', 'og:image:alt', imageAlt);
    upsertMeta('property', 'og:image:width', String(SITE_OG_IMAGE_WIDTH));
    upsertMeta('property', 'og:image:height', String(SITE_OG_IMAGE_HEIGHT));
    upsertMeta('property', 'og:locale', language === 'fa' ? 'fa_IR' : 'en_US');
    upsertMeta('property', 'og:locale:alternate', language === 'fa' ? 'en_US' : 'fa_IR');

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:image', absoluteImage);
    upsertMeta('name', 'twitter:image:alt', imageAlt);

    upsertLink('canonical', canonical);
    // Language is client-side (no /fa|/en paths) — only declare x-default to avoid duplicate hreflang.
    upsertLink('alternate', canonical, { hreflang: 'x-default' });
  }, [absoluteImage, canonical, description, imageAlt, language, noIndex, title]);
}

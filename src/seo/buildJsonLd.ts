import {
  SITE_ALTERNATE_NAMES,
  SITE_EMAIL,
  SITE_KNOWS_ABOUT,
  SITE_LOGO,
  SITE_NAME,
  SITE_OG_IMAGE,
  SITE_PHONE_E164,
  SITE_URL,
} from '@/constants/site';
import { SOCIAL_LINKS } from '@/constants/navigation';

export interface JsonLdPageInput {
  path: string;
  title: string;
  description: string;
  image?: string;
  language: 'fa' | 'en';
  breadcrumbs: Array<{ name: string; path: string }>;
  pageType?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' | 'ItemPage' | undefined;
}

function absoluteUrl(path: string) {
  if (path.startsWith('http')) {
    return path;
  }
  return `${SITE_URL}${path === '/' ? '/' : path}`;
}

/** Organization + page graph for Google rich results. Visible NAP must match this markup. */
export function buildJsonLd({
  path,
  title,
  description,
  image = SITE_OG_IMAGE,
  language,
  breadcrumbs,
  pageType = 'WebPage',
}: JsonLdPageInput) {
  const pageUrl = absoluteUrl(path);
  const imageUrl = absoluteUrl(image);
  const inLanguage = language === 'fa' ? 'fa-IR' : 'en-US';

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: [...SITE_ALTERNATE_NAMES],
        inLanguage: ['fa-IR', 'en-US'],
        description:
          'فلورن دیزاین — استودیو گل‌آرایی مدرن در تهران. Floren Design modern floral design studio for weddings and celebrations.',
        publisher: { '@id': `${SITE_URL}/#organization` },
      },
      {
        '@type': ['Florist', 'LocalBusiness'],
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        alternateName: [...SITE_ALTERNATE_NAMES],
        legalName: SITE_NAME,
        url: `${SITE_URL}/`,
        image: [`${SITE_URL}${SITE_OG_IMAGE}`, imageUrl],
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}${SITE_LOGO}`,
        },
        description:
          'Floren Design (فلورن دیزاین) — modern floral design studio in Tehran for weddings, ceremonies, memorials and custom installations. استودیو گل‌آرایی مدرن فلورن دیزاین در تهران.',
        email: SITE_EMAIL,
        telephone: SITE_PHONE_E164,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Tehran',
          addressRegion: 'Tehran',
          addressCountry: 'IR',
        },
        areaServed: [
          { '@type': 'City', name: 'Tehran' },
          { '@type': 'Country', name: 'Iran' },
        ],
        openingHoursSpecification: [
          {
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: [
              'Monday',
              'Tuesday',
              'Wednesday',
              'Thursday',
              'Friday',
              'Saturday',
              'Sunday',
            ],
            opens: '09:00',
            closes: '18:00',
          },
        ],
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: SITE_PHONE_E164,
            email: SITE_EMAIL,
            contactType: 'customer service',
            areaServed: 'IR',
            availableLanguage: ['Persian', 'English'],
          },
        ],
        knowsAbout: [...SITE_KNOWS_ABOUT],
        makesOffer: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: language === 'fa' ? 'گل‌آرایی عروسی' : 'Wedding floral design',
              serviceType: 'Wedding flowers',
              areaServed: 'Tehran',
              provider: { '@id': `${SITE_URL}/#organization` },
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: language === 'fa' ? 'گل‌آرایی مدرن مراسم' : 'Modern event floral design',
              serviceType: 'Event floristry',
              areaServed: 'Tehran',
              provider: { '@id': `${SITE_URL}/#organization` },
            },
          },
        ],
        sameAs: [SOCIAL_LINKS.instagram],
        priceRange: '$$',
      },
      {
        '@type': pageType,
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        inLanguage,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#organization` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: imageUrl,
        },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: breadcrumbs.map((crumb, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: crumb.name,
          item: absoluteUrl(crumb.path),
        })),
      },
    ],
  };
}

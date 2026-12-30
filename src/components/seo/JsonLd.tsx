import { useEffect } from 'react';
import {
  SITE_ALTERNATE_NAMES,
  SITE_NAME,
  SITE_NAME_FA,
  SITE_OG_IMAGE,
  SITE_URL,
} from '@/constants/site';
import { CONTACT_INFO, SOCIAL_LINKS } from '@/constants/navigation';

const SCRIPT_ID = 'floren-json-ld';

/** Inject LocalBusiness + WebSite structured data once for rich results. */
export function JsonLd() {
  useEffect(() => {
    const data = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': `${SITE_URL}/#website`,
          url: SITE_URL,
          name: SITE_NAME,
          alternateName: [...SITE_ALTERNATE_NAMES],
          inLanguage: ['fa-IR', 'en-US'],
          description:
            'فلورن دیزاین — استودیو گل‌آرایی رویداد در تهران. Floren Design floral atelier for weddings and celebrations.',
          publisher: { '@id': `${SITE_URL}/#organization` },
        },
        {
          '@type': ['Florist', 'LocalBusiness'],
          '@id': `${SITE_URL}/#organization`,
          name: SITE_NAME,
          alternateName: [...SITE_ALTERNATE_NAMES],
          legalName: SITE_NAME,
          url: SITE_URL,
          image: `${SITE_URL}${SITE_OG_IMAGE}`,
          logo: {
            '@type': 'ImageObject',
            url: `${SITE_URL}/logo-monogram.webp`,
          },
          description:
            'Floren Design (فلورن دیزاین) — floral event design studio in Tehran for weddings, ceremonies, memorials and custom installations.',
          email: CONTACT_INFO.emailAtelier,
          telephone: '+98-991-204-4915',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Tehran',
            addressRegion: 'Tehran',
            addressCountry: 'IR',
          },
          geo: {
            '@type': 'GeoCoordinates',
            addressCountry: 'IR',
          },
          areaServed: [
            { '@type': 'City', name: 'Tehran' },
            { '@type': 'Country', name: 'Iran' },
          ],
          contactPoint: [
            {
              '@type': 'ContactPoint',
              telephone: '+98-991-204-4915',
              contactType: 'customer service',
              areaServed: 'IR',
              availableLanguage: ['Persian', 'English'],
            },
          ],
          knowsAbout: [
            'wedding floral design',
            'event floristry',
            'ceremony flowers',
            'گل‌آرایی عروسی',
            'گل‌آرایی مراسم',
            SITE_NAME_FA,
          ],
          sameAs: [SOCIAL_LINKS.instagram],
          priceRange: '$$',
        },
      ],
    };

    let script = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = SCRIPT_ID;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  }, []);

  return null;
}

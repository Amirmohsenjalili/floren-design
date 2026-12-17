import { useEffect } from 'react';
import { SITE_NAME, SITE_NAME_FA, SITE_OG_IMAGE, SITE_URL } from '@/constants/site';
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
          alternateName: [SITE_NAME_FA, 'Floren', 'florendesign', 'florendesign.ir'],
          inLanguage: ['fa-IR', 'en-US'],
          publisher: { '@id': `${SITE_URL}/#organization` },
        },
        {
          '@type': ['Florist', 'LocalBusiness'],
          '@id': `${SITE_URL}/#organization`,
          name: SITE_NAME,
          alternateName: SITE_NAME_FA,
          url: SITE_URL,
          image: `${SITE_URL}${SITE_OG_IMAGE}`,
          logo: `${SITE_URL}/logo-monogram.webp`,
          description:
            'Floren Design — floral event design studio in Tehran for weddings, ceremonies, and celebrations.',
          email: CONTACT_INFO.emailAtelier,
          telephone: '+98-991-204-4915',
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Tehran',
            addressCountry: 'IR',
          },
          areaServed: {
            '@type': 'City',
            name: 'Tehran',
          },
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

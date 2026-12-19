import { useTranslation } from 'react-i18next';
import { PageMasthead, PageWrapper } from '@/components/common';
import { BeforeYouWrite } from './BeforeYouWrite';
import { ContactBody } from './ContactBody';

export function ContactPage() {
  const { t } = useTranslation();

  return (
    <PageWrapper
      title={t('seo.contact.title')}
      description={t('seo.contact.description')}
      path="/contact"
      image="/contact-atelier.webp"
      ariaLabel={t('scaffold.contact')}
    >
      <PageMasthead
        label={t('pageHeader.contact.label')}
        index={t('pageHeader.contact.index')}
        title={t('pageHeader.contact.title')}
        intro={t('pageHeader.contact.intro')}
        image="/contact-atelier.webp"
        imageAlt={t('contactBody.imageAlt')}
      />
      <ContactBody />
      <BeforeYouWrite />
    </PageWrapper>
  );
}

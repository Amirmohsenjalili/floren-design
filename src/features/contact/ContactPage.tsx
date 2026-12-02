import { useTranslation } from 'react-i18next';
import { PageHeader, PageWrapper } from '@/components/common';
import { ContactBody } from './ContactBody';

/** Contact page — Pencil Contact Body UI (submit disabled for now). */
export function ContactPage() {
  const { t } = useTranslation();

  return (
    <PageWrapper
      title={t('seo.contact.title')}
      description={t('seo.contact.description')}
      ariaLabel={t('scaffold.contact')}
    >
      <PageHeader
        label={t('pageHeader.contact.label')}
        index={t('pageHeader.contact.index')}
        title={t('pageHeader.contact.title')}
        intro={t('pageHeader.contact.intro')}
      />
      <ContactBody />
    </PageWrapper>
  );
}

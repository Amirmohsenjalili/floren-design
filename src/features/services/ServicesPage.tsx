import { useTranslation } from 'react-i18next';
import { CommissionCta, PageMasthead, PageWrapper } from '@/components/common';
import { ProcessSummary } from './ProcessSummary';
import { ServiceBlocks } from './ServiceBlocks';

export function ServicesPage() {
  const { t } = useTranslation();

  return (
    <PageWrapper
      title={t('seo.services.title')}
      description={t('seo.services.description')}
      path="/services"
      image="/service-blocks/01.webp"
      ariaLabel={t('scaffold.services')}
    >
      <PageMasthead
        label={t('pageHeader.services.label')}
        index={t('pageHeader.services.index')}
        title={t('pageHeader.services.title')}
        intro={t('pageHeader.services.intro')}
        image="/services.webp"
        imageAlt={t('home.services.imgDec')}
      />
      <ServiceBlocks />
      <ProcessSummary />
      <CommissionCta
        eyebrow={t('commissionCta.services.eyebrow')}
        headline={t('commissionCta.services.headline')}
        linkLabel={t('commissionCta.services.linkLabel')}
        note={t('commissionCta.services.note')}
      />
    </PageWrapper>
  );
}

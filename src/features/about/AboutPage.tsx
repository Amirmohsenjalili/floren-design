import { useTranslation } from 'react-i18next';
import { CommissionCta, PageHeader, PageWrapper } from '@/components/common';
import { AtelierImage } from './AtelierImage';
import { Milestones } from './Milestones';
import { Philosophy } from './Philosophy';
import { Press } from './Press';
import { Story } from './Story';

/**
 * About page — Pencil About (header → atelier → story → philosophy → milestones → press → CTA).
 */
export function AboutPage() {
  const { t } = useTranslation();

  return (
    <PageWrapper
      title={t('seo.about.title')}
      description={t('seo.about.description')}
      ariaLabel={t('scaffold.about')}
    >
      <PageHeader
        label={t('pageHeader.about.label')}
        index={t('pageHeader.about.index')}
        title={t('pageHeader.about.title')}
        intro={t('pageHeader.about.intro')}
      />
      <AtelierImage />
      <Story />
      <Philosophy />
      <Milestones />
      <Press />
      <CommissionCta
        eyebrow={t('commissionCta.about.eyebrow')}
        headline={t('commissionCta.about.headline')}
        linkLabel={t('commissionCta.about.linkLabel')}
        note={t('commissionCta.about.note')}
      />
    </PageWrapper>
  );
}

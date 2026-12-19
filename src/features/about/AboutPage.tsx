import { useTranslation } from 'react-i18next';
import { CommissionCta, PageMasthead, PageWrapper } from '@/components/common';
import { Philosophy } from './Philosophy';
import { Story } from './Story';

export function AboutPage() {
  const { t } = useTranslation();

  return (
    <PageWrapper
      title={t('seo.about.title')}
      description={t('seo.about.description')}
      path="/about"
      image="/about-atelier.webp"
      ariaLabel={t('scaffold.about')}
    >
      <PageMasthead
        label={t('pageHeader.about.label')}
        index={t('pageHeader.about.index')}
        title={t('pageHeader.about.title')}
        intro={t('pageHeader.about.intro')}
        image="/about-atelier.webp"
        imageAlt={t('about.atelierImageAlt')}
      />
      <Story />
      <Philosophy />
      <CommissionCta
        eyebrow={t('commissionCta.about.eyebrow')}
        headline={t('commissionCta.about.headline')}
        linkLabel={t('commissionCta.about.linkLabel')}
        note={t('commissionCta.about.note')}
      />
    </PageWrapper>
  );
}

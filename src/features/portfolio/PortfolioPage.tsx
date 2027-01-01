import { useTranslation } from 'react-i18next';
import { CommissionCta, PageMasthead, PageWrapper } from '@/components/common';
import { Gallery } from './Gallery';

export function PortfolioPage() {
  const { t } = useTranslation();

  return (
    <PageWrapper
      title={t('seo.portfolio.title')}
      description={t('seo.portfolio.description')}
      path="/portfolio"
      image="/portfolio/01.webp"
      ariaLabel={t('scaffold.portfolio')}
    >
      <PageMasthead
        label={t('pageHeader.portfolio.label')}
        index={t('pageHeader.portfolio.index')}
        title={t('pageHeader.portfolio.title')}
        intro={t('pageHeader.portfolio.intro')}
        image="/portfolio/04.webp"
        imageAlt={`${t('portfolio.gallery.items.04.title')} — ${t('portfolio.spaces.tables')}`}
      />
      <Gallery />
      <CommissionCta
        eyebrow={t('commissionCta.portfolio.eyebrow')}
        headline={t('commissionCta.portfolio.headline')}
        linkLabel={t('commissionCta.portfolio.linkLabel')}
        note={t('commissionCta.portfolio.note')}
      />
    </PageWrapper>
  );
}

import { useTranslation } from 'react-i18next';
import { PageWrapper } from '@/components/common';
import { Hero } from './Hero';
import { Banner } from './Banner';
import { SelectedWork } from './SelectedWork';

/** Home page — Pencil Home sections. */
export function HomePage() {
  const { t } = useTranslation();

  return (
    <PageWrapper
      title={t('seo.home.title')}
      description={t('seo.home.description')}
      ariaLabel={t('scaffold.home')}
    >
      <Hero />
      <Banner />
      <SelectedWork />
    </PageWrapper>
  );
}

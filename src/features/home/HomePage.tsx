import { useTranslation } from 'react-i18next';
import { PageWrapper } from '@/components/common';
import { Hero } from './Hero';
import { Banner } from './Banner';
import { SelectedWork } from './SelectedWork';
import { NoteWork } from './NoteWork';
import { useMediaQuery, useTheme } from '@mui/material';
import { AboutUs } from './AboutUs';
import { Services } from './Services';

/** Home page — Pencil Home sections. */
export function HomePage() {
  const { t } = useTranslation();
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));
  console.log('🚀 ~ HomePage ~ isDesktop:', isDesktop);

  return (
    <PageWrapper
      title={t('seo.home.title')}
      description={t('seo.home.description')}
      ariaLabel={t('scaffold.home')}
    >
      <Hero />
      <Banner />
      <SelectedWork />
      {isDesktop && <NoteWork />}
      <AboutUs isDesktop={isDesktop} />
      <Services isDesktop={isDesktop} />
    </PageWrapper>
  );
}

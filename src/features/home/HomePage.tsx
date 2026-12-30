import { Box } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { PageWrapper } from '@/components/common';
import { AboutUs } from './AboutUs';
import { Banner } from './Banner';
import { Hero } from './Hero';
import { Inquiry } from './Inquiry';
import { NoteWork } from './NoteWork';
import { Process } from './Process';
import { SelectedWork } from './SelectedWork';
import { Services } from './Services';

/** Home page — Pencil Home sections. */
export function HomePage() {
  const { t } = useTranslation();

  return (
    <PageWrapper
      title={t('seo.home.title')}
      description={t('seo.home.description')}
      path="/"
      image="/home-hero.webp"
      ariaLabel={t('scaffold.home')}
    >
      <Hero />
      <Banner />
      <SelectedWork />
      <Box sx={{ display: { xs: 'none', md: 'block' } }}>
        <NoteWork />
      </Box>
      <AboutUs />
      <Services />
      <Process />
      <Inquiry />
    </PageWrapper>
  );
}

import { PageWrapper } from '@/components/common';
import { useTranslation } from 'react-i18next';
import { DisciplineBand } from './components/DisciplineBand';
import { Hero } from './components/Hero';
import { Inquiry } from './components/Inquiry';
import { Interlude } from './components/Interlude';
import { Process } from './components/Process';
import { SelectedWork } from './components/SelectedWork';
import { Services } from './components/Services';
import { StudioStatement } from './components/StudioStatement';

export function HomePage() {
  const { t } = useTranslation('common');

  return (
    <PageWrapper
      title={t('seo.home.title')}
      description={t('seo.home.description')}
      ariaLabel={t('nav.home')}
    >
      <Hero />
      <DisciplineBand />
      <SelectedWork />
      <Interlude />
      <StudioStatement />
      <Services />
      <Process />
      <Inquiry />
    </PageWrapper>
  );
}

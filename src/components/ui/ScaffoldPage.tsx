import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Container, PageHeader, PageWrapper } from '@/components/common';

type SeoKey =
  | 'home'
  | 'portfolio'
  | 'portfolioDetail'
  | 'services'
  | 'about'
  | 'contact'
  | 'process'
  | 'journal'
  | 'notFound';

type ScaffoldKey =
  | 'home'
  | 'portfolio'
  | 'portfolioDetail'
  | 'services'
  | 'about'
  | 'contact'
  | 'process'
  | 'journal'
  | 'notFound';

type PageHeaderKey = Exclude<ScaffoldKey, 'notFound'>;

interface ScaffoldPageProps {
  scaffoldKey: ScaffoldKey;
  seoKey: SeoKey;
  detail?: string;
}

/**
 * Temporary route placeholder. Uses the shared PageHeader; body content is still scaffolding.
 */
export function ScaffoldPage({ scaffoldKey, seoKey, detail }: ScaffoldPageProps) {
  const { t } = useTranslation();
  const title = t(`seo.${seoKey}.title`);
  const description = t(`seo.${seoKey}.description`);
  const headerKey = (scaffoldKey === 'notFound' ? 'home' : scaffoldKey) as PageHeaderKey;

  return (
    <PageWrapper title={title} description={description} ariaLabel={t(`scaffold.${scaffoldKey}`)}>
      <PageHeader
        label={t(`pageHeader.${headerKey}.label`)}
        index={t(`pageHeader.${headerKey}.index`)}
        title={t(`pageHeader.${headerKey}.title`)}
        intro={t(`pageHeader.${headerKey}.intro`)}
      />

      <Box
        sx={{
          py: { xs: 6, md: 8 },
          borderBlockStart: '1px dashed',
          borderColor: 'divider',
        }}
      >
        <Container>
          <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 520 }}>
            {t('scaffold.description')}
          </Typography>
          {detail ? (
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2 }}>
              {detail}
            </Typography>
          ) : null}
        </Container>
      </Box>
    </PageWrapper>
  );
}

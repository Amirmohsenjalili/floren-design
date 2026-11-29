import { Box, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Container, PageWrapper } from '@/components/common';

type SeoKey =
  | 'home'
  | 'portfolio'
  | 'portfolioDetail'
  | 'services'
  | 'about'
  | 'contact'
  | 'notFound';

type ScaffoldKey =
  | 'home'
  | 'portfolio'
  | 'portfolioDetail'
  | 'services'
  | 'about'
  | 'contact'
  | 'notFound'
  | 'title'
  | 'description'
  | 'notFoundHint'
  | 'backHome';

interface ScaffoldPageProps {
  scaffoldKey: Exclude<ScaffoldKey, 'title' | 'description' | 'notFoundHint' | 'backHome'>;
  seoKey: SeoKey;
  detail?: string;
}

/**
 * Temporary route placeholder. Clearly marked as scaffolding — replace during visual implementation.
 */
export function ScaffoldPage({ scaffoldKey, seoKey, detail }: ScaffoldPageProps) {
  const { t } = useTranslation();
  const title = t(`seo.${seoKey}.title`);
  const description = t(`seo.${seoKey}.description`);

  return (
    <PageWrapper title={title} description={description} ariaLabel={t(`scaffold.${scaffoldKey}`)}>
      <Box
        sx={{
          py: { xs: 8, md: 12 },
          borderBlockEnd: '1px dashed',
          borderColor: 'divider',
        }}
      >
        <Container>
          <Stack
            spacing={2}
            sx={{
              maxWidth: 640,
            }}
          >
            <Typography
              variant="overline"
              color="secondary"
              sx={{ letterSpacing: (theme) => (theme.direction === 'rtl' ? 0 : '0.16em') }}
            >
              {t('scaffold.title')}
            </Typography>
            <Typography variant="h2" component="h1">
              {t(`scaffold.${scaffoldKey}`)}
            </Typography>
            <Typography variant="body1" color="textSecondary">
              {t('scaffold.description')}
            </Typography>
            {detail ? (
              <Typography variant="caption" color="textSecondary">
                {detail}
              </Typography>
            ) : null}
          </Stack>
        </Container>
      </Box>
    </PageWrapper>
  );
}

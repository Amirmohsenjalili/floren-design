import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';
import { CommissionCta, Container, PageHeader, PageWrapper } from '@/components/common';

/** Scaffolding only — visual project detail will be implemented from Pencil. */
export function PortfolioDetailPage() {
  const { t } = useTranslation();
  const { slug } = useParams<{ slug: string }>();

  return (
    <PageWrapper
      title={t('seo.portfolioDetail.title')}
      description={t('seo.portfolioDetail.description')}
      path={slug ? `/portfolio/${slug}` : '/portfolio'}
      noIndex
      ariaLabel={t('scaffold.portfolioDetail')}
    >
      <PageHeader
        label={t('pageHeader.portfolioDetail.label')}
        index={t('pageHeader.portfolioDetail.index')}
        title={t('pageHeader.portfolioDetail.title')}
        intro={t('pageHeader.portfolioDetail.intro')}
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
          {slug ? (
            <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 2 }}>
              slug: {slug}
            </Typography>
          ) : null}
        </Container>
      </Box>

      <CommissionCta
        eyebrow={t('commissionCta.portfolioDetail.eyebrow')}
        headline={t('commissionCta.portfolioDetail.headline')}
        linkLabel={t('commissionCta.portfolioDetail.linkLabel')}
        note={t('commissionCta.portfolioDetail.note')}
      />
    </PageWrapper>
  );
}

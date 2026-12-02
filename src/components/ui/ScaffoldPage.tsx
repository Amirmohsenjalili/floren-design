import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { CommissionCta, Container, PageHeader, PageWrapper } from '@/components/common';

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
type CommissionCtaKey = 'portfolio' | 'portfolioDetail' | 'services' | 'about';

const COMMISSION_CTA_KEYS = new Set<CommissionCtaKey>([
  'portfolio',
  'portfolioDetail',
  'services',
  'about',
]);

interface ScaffoldPageProps {
  scaffoldKey: ScaffoldKey;
  seoKey: SeoKey;
  detail?: string;
}

/**
 * Temporary route placeholder. Uses shared PageHeader + CommissionCta; body is still scaffolding.
 */
export function ScaffoldPage({ scaffoldKey, seoKey, detail }: ScaffoldPageProps) {
  const { t } = useTranslation();
  const title = t(`seo.${seoKey}.title`);
  const description = t(`seo.${seoKey}.description`);
  const headerKey = (scaffoldKey === 'notFound' ? 'home' : scaffoldKey) as PageHeaderKey;
  const ctaKey = COMMISSION_CTA_KEYS.has(scaffoldKey as CommissionCtaKey)
    ? (scaffoldKey as CommissionCtaKey)
    : null;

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

      {ctaKey ? (
        <CommissionCta
          eyebrow={t(`commissionCta.${ctaKey}.eyebrow`)}
          headline={t(`commissionCta.${ctaKey}.headline`)}
          linkLabel={t(`commissionCta.${ctaKey}.linkLabel`)}
          note={t(`commissionCta.${ctaKey}.note`)}
        />
      ) : null}
    </PageWrapper>
  );
}

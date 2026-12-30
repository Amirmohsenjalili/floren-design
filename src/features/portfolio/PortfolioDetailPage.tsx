import { Box, Button, Stack, Typography } from '@mui/material';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link as RouterLink, useParams } from 'react-router-dom';
import {
  CommissionCta,
  Container,
  PageMasthead,
  PageWrapper,
  SmartImage,
} from '@/components/common';
import { ROUTES } from '@/constants/routes';
import { useLanguage } from '@/hooks';
import { NotFoundPage } from '@/features/not-found';
import { PORTFOLIO_PROJECTS, getPortfolioProject, portfolioProjectPath } from './projects';

export function PortfolioDetailPage() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';
  const { slug } = useParams<{ slug: string }>();
  const project = getPortfolioProject(slug);

  if (!project) {
    return <NotFoundPage />;
  }

  const index = PORTFOLIO_PROJECTS.findIndex((item) => item.id === project.id);
  const related = [1, 2, 3].map(
    (offset) => PORTFOLIO_PROJECTS[(index + offset) % PORTFOLIO_PROJECTS.length]!,
  );
  const title = t(`portfolio.gallery.items.${project.id}.title`);
  const kind = t(`portfolio.gallery.items.${project.id}.kind`);
  const BackArrow = isFa ? ArrowRight : ArrowLeft;

  return (
    <PageWrapper
      title={`${title} | ${t('seo.portfolioDetail.title')}`}
      description={`${title} — ${kind}. ${t('seo.portfolioDetail.description')}`}
      path={portfolioProjectPath(project.id)}
      image={project.image}
      ariaLabel={title}
    >
      <PageMasthead
        label={t(`portfolio.gallery.items.${project.id}.index`)}
        index={kind}
        title={title}
        intro={t('portfolio.detail.intro')}
        image={project.image}
        imageAlt={title}
      />

      <Box component="section" sx={{ bgcolor: 'background.default', py: { xs: 6, md: 10 } }}>
        <Container>
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 0.7fr) minmax(0, 1.3fr)' },
              gap: { xs: 3, md: 8 },
              alignItems: 'start',
            }}
          >
            <Stack spacing={1.25}>
              <Typography variant="caption" color="secondary">
                {t(`portfolio.gallery.items.${project.id}.index`)}
              </Typography>
              <Typography component="h2" variant="h3">
                {title}
              </Typography>
              <Typography variant="body1" color="text.secondary">
                {kind}
              </Typography>
            </Stack>

            <Box>
              <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 620, mb: 3 }}>
                {t('portfolio.detail.body')}
              </Typography>
              <Button
                component={RouterLink}
                to={ROUTES.portfolio}
                variant="outlined"
                startIcon={<BackArrow size={16} strokeWidth={1.5} aria-hidden />}
                sx={{ minHeight: 48 }}
              >
                {t('portfolio.detail.back')}
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

      <Box
        component="section"
        aria-label={t('portfolio.detail.more')}
        sx={{ bgcolor: 'background.default', pb: { xs: 6, md: 9 } }}
      >
        <Container>
          <Typography component="h2" variant="caption" color="secondary" sx={{ display: 'block', mb: 2, fontWeight: 400 }}>
            {t('portfolio.detail.more')}
          </Typography>
          <Box
            aria-hidden
            sx={{ width: '100%', height: '1px', bgcolor: 'divider', mb: { xs: 3, md: 4 } }}
          />
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, minmax(0, 1fr))' },
              gap: { xs: 4, md: 3.5 },
            }}
          >
            {related.map((item) => {
              const relatedTitle = t(`portfolio.gallery.items.${item.id}.title`);
              return (
                <Box
                  key={item.id}
                  component={RouterLink}
                  to={portfolioProjectPath(item.id)}
                  sx={{
                    display: 'flex',
                    flexDirection: 'column',
                    minWidth: 0,
                    textDecoration: 'none',
                    color: 'inherit',
                    '&:hover img': { transform: 'scale(1.04)' },
                    '&:focus-visible': {
                      outline: '1px solid',
                      outlineColor: 'primary.main',
                      outlineOffset: 4,
                    },
                  }}
                >
                  <Box
                    sx={{
                      overflow: 'hidden',
                      aspectRatio: '4 / 5',
                      bgcolor: 'background.paper',
                      '& img': {
                        width: '100%',
                        height: '100%',
                        maxWidth: 'none',
                        transition: 'transform 560ms ease',
                      },
                    }}
                  >
                    <SmartImage
                      src={item.image}
                      alt={relatedTitle}
                      sizes="(max-width: 900px) 100vw, 30vw"
                      sx={{ width: '100%', height: '100%' }}
                    />
                  </Box>
                  <Typography variant="caption" color="secondary" sx={{ mt: 2 }}>
                    {t(`portfolio.gallery.items.${item.id}.index`)}
                  </Typography>
                  <Typography component="h3" variant="h5" sx={{ mt: 0.75 }}>
                    {relatedTitle}
                  </Typography>
                </Box>
              );
            })}
          </Box>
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

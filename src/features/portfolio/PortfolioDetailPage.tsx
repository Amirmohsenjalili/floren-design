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
import {
  PORTFOLIO_PROJECTS,
  getPortfolioProject,
  getProjectShots,
  listSpaceCards,
  portfolioProjectPath,
} from './projects';

function formatIndex(value: number, isFa: boolean) {
  const padded = String(value).padStart(2, '0');
  return isFa ? padded.replace(/\d/g, (digit) => '۰۱۲۳۴۵۶۷۸۹'[Number(digit)]!) : padded;
}

export function PortfolioDetailPage() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';
  const { slug } = useParams<{ slug: string }>();
  const project = getPortfolioProject(slug);

  if (!project) {
    return <NotFoundPage />;
  }

  const isProject = project.kind === 'project';
  const photographedSpaces = project.spaces.filter(
    (space) => getProjectShots(project, space).length > 0,
  );
  const sameOccasion = PORTFOLIO_PROJECTS.filter(
    (item) => item.id !== project.id && item.occasion === project.occasion,
  );
  const sameSpace = listSpaceCards(project.space).filter((card) => card.projectId !== project.id);
  const relatedProjects = (
    sameOccasion.length > 0
      ? sameOccasion
      : PORTFOLIO_PROJECTS.filter((item) => item.id !== project.id)
  ).slice(0, 3);
  const title = t(`portfolio.gallery.items.${project.id}.title`);
  const kind = t(`portfolio.gallery.items.${project.id}.kind`);
  const occasion = t(`portfolio.occasions.${project.occasion}`);
  const spaceLabel = t(`portfolio.spaces.${project.space}`);
  const BackArrow = isFa ? ArrowRight : ArrowLeft;
  const backTo = isProject
    ? `${ROUTES.portfolio}?view=projects`
    : `${ROUTES.portfolio}?view=spaces&space=${project.space}`;

  return (
    <PageWrapper
      title={`${title} | ${t('seo.portfolioDetail.title')}`}
      description={`${title} — ${isProject ? occasion : spaceLabel} — ${kind}. ${t('seo.portfolioDetail.description')}`}
      path={portfolioProjectPath(project.id)}
      image={project.image}
      ariaLabel={title}
    >
      <PageMasthead
        label={isProject ? occasion : spaceLabel}
        index={kind}
        title={title}
        intro={isProject ? t('portfolio.detail.projectIntro') : t('portfolio.detail.spaceIntro')}
        image={project.image}
        imageAlt={`${title} — ${isProject ? occasion : spaceLabel}`}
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
                {isProject ? kind : `${spaceLabel} — ${kind}`}
              </Typography>
            </Stack>

            <Box>
              <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 620, mb: 3 }}>
                {isProject
                  ? t('portfolio.detail.projectBody')
                  : t(`portfolio.spaceCopy.${project.space}`)}
              </Typography>
              <Button
                component={RouterLink}
                to={backTo}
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

      {isProject && photographedSpaces.length > 0 ? (
        <Box
          component="section"
          aria-labelledby="portfolio-spaces-heading"
          sx={{ bgcolor: 'background.default', pb: { xs: 6, md: 10 } }}
        >
          <Container>
            <Typography
              id="portfolio-spaces-heading"
              component="h2"
              variant="caption"
              color="secondary"
              sx={{ display: 'block', mb: 2, fontWeight: 400 }}
            >
              {t('portfolio.detail.spacesLabel')}
            </Typography>
            <Box
              aria-hidden
              sx={{ width: '100%', height: '1px', bgcolor: 'divider', mb: { xs: 3, md: 4 } }}
            />

            {photographedSpaces.length > 1 ? (
              <Box
                component="nav"
                aria-label={t('portfolio.detail.spacesLabel')}
                sx={{
                  display: 'flex',
                  gap: 1,
                  overflowX: 'auto',
                  mb: { xs: 4, md: 6 },
                  scrollbarWidth: 'none',
                  '&::-webkit-scrollbar': { display: 'none' },
                }}
              >
                {photographedSpaces.map((space) => (
                  <Box
                    key={space}
                    component="a"
                    href={`#space-${space}`}
                    sx={{
                      flex: '0 0 auto',
                      px: 1.75,
                      py: 1,
                      minHeight: 40,
                      display: 'inline-flex',
                      alignItems: 'center',
                      border: '1px solid',
                      borderColor: 'divider',
                      color: 'text.primary',
                      textDecoration: 'none',
                      fontSize: '0.875rem',
                      whiteSpace: 'nowrap',
                      '&:hover': { borderColor: 'primary.main', color: 'primary.main' },
                      '&:focus-visible': {
                        outline: '1px solid',
                        outlineColor: 'primary.main',
                        outlineOffset: 3,
                      },
                    }}
                  >
                    {t(`portfolio.spaces.${space}`)}
                  </Box>
                ))}
              </Box>
            ) : null}

            <Stack spacing={{ xs: 6, md: 9 }}>
              {photographedSpaces.map((space, spaceIndex) => {
                const shots = getProjectShots(project, space);
                const [leadShot] = shots;
                if (!leadShot) {
                  return null;
                }
                const spaceTitle = t(`portfolio.spaces.${space}`);

                return (
                  <Box
                    key={space}
                    component="article"
                    id={`space-${space}`}
                    sx={{
                      scrollMarginTop: { xs: 96, md: 112 },
                    }}
                  >
                    <Box
                      sx={{
                        display: 'grid',
                        gridTemplateColumns: {
                          xs: '1fr',
                          md:
                            spaceIndex % 2 === 0
                              ? 'minmax(0, 1.15fr) minmax(0, 0.85fr)'
                              : 'minmax(0, 0.85fr) minmax(0, 1.15fr)',
                        },
                        gap: { xs: 2.5, md: 7 },
                        alignItems: 'center',
                      }}
                    >
                      <Box
                        sx={{
                          order: { xs: 1, md: spaceIndex % 2 === 0 ? 1 : 2 },
                          position: 'relative',
                        }}
                      >
                        <Box
                          sx={{
                            overflow: 'hidden',
                            aspectRatio: { xs: '4 / 5', md: '5 / 4' },
                            bgcolor: 'background.paper',
                            '& img': {
                              width: '100%',
                              height: '100%',
                              maxWidth: 'none',
                              transition: 'transform 560ms ease',
                            },
                            '&:hover img': { transform: 'scale(1.04)' },
                          }}
                        >
                          <SmartImage
                            src={leadShot.image}
                            alt={`${title} — ${spaceTitle}`}
                            sizes="(max-width: 900px) 100vw, 55vw"
                            onLoad={(event) => {
                              const image = event.currentTarget;
                              if (
                                image instanceof HTMLImageElement &&
                                image.naturalHeight > image.naturalWidth &&
                                image.parentElement
                              ) {
                                image.parentElement.style.aspectRatio = '4 / 5';
                              }
                            }}
                            sx={{ width: '100%', height: '100%' }}
                          />
                        </Box>
                      </Box>

                      <Stack
                        spacing={1.5}
                        sx={{ order: { xs: 2, md: spaceIndex % 2 === 0 ? 2 : 1 }, maxWidth: 520 }}
                      >
                        <Typography variant="caption" color="secondary">
                          {formatIndex(spaceIndex + 1, isFa)}
                        </Typography>
                        <Typography component="h3" variant="h3">
                          {spaceTitle}
                        </Typography>
                        <Typography
                          variant="body1"
                          color="text.secondary"
                          sx={{ lineHeight: isFa ? 1.95 : 1.8 }}
                        >
                          {t(`portfolio.spaceCopy.${space}`)}
                        </Typography>
                      </Stack>
                    </Box>
                  </Box>
                );
              })}
            </Stack>
          </Container>
        </Box>
      ) : (
        <Box
          component="section"
          id={`space-${project.space}`}
          aria-labelledby="portfolio-space-heading"
          sx={{
            bgcolor: 'background.default',
            pb: { xs: 6, md: 10 },
            scrollMarginTop: { xs: 96, md: 112 },
          }}
        >
          <Container>
            <Typography
              id="portfolio-space-heading"
              component="h2"
              variant="caption"
              color="secondary"
              sx={{ display: 'block', mb: 2, fontWeight: 400 }}
            >
              {spaceLabel}
            </Typography>
            <Box
              aria-hidden
              sx={{ width: '100%', height: '1px', bgcolor: 'divider', mb: { xs: 3, md: 4 } }}
            />
            <Box
              sx={{
                overflow: 'hidden',
                aspectRatio: { xs: '4 / 5', md: '16 / 9' },
                bgcolor: 'background.paper',
                '& img': { width: '100%', height: '100%', maxWidth: 'none' },
              }}
            >
              <SmartImage
                src={project.image}
                alt={`${title} — ${spaceLabel}`}
                sizes="100vw"
                sx={{ width: '100%', height: '100%' }}
              />
            </Box>
          </Container>
        </Box>
      )}

      {isProject && relatedProjects.length > 0 ? (
        <Box
          component="section"
          aria-labelledby="portfolio-more-heading"
          sx={{ bgcolor: 'background.default', pb: { xs: 6, md: 9 } }}
        >
          <Container>
            <Typography
              id="portfolio-more-heading"
              component="h2"
              variant="caption"
              color="secondary"
              sx={{ display: 'block', mb: 2, fontWeight: 400 }}
            >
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
              {relatedProjects.map((item) => {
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
                      {item.kind === 'project'
                        ? t(`portfolio.occasions.${item.occasion}`)
                        : t(`portfolio.spaces.${item.space}`)}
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
      ) : null}

      {!isProject && sameSpace.length > 0 ? (
        <Box
          component="section"
          aria-labelledby="portfolio-more-spaces-heading"
          sx={{ bgcolor: 'background.default', pb: { xs: 6, md: 9 } }}
        >
          <Container>
            <Typography
              id="portfolio-more-spaces-heading"
              component="h2"
              variant="caption"
              color="secondary"
              sx={{ display: 'block', mb: 2, fontWeight: 400 }}
            >
              {t('portfolio.detail.moreSpaces')}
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
              {sameSpace.slice(0, 3).map((card) => {
                const relatedTitle = t(`portfolio.gallery.items.${card.projectId}.title`);
                return (
                  <Box
                    key={`${card.projectId}-${card.space}`}
                    component={RouterLink}
                    to={portfolioProjectPath(card.projectId)}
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
                        src={card.image}
                        alt={relatedTitle}
                        sizes="(max-width: 900px) 100vw, 30vw"
                        sx={{ width: '100%', height: '100%' }}
                      />
                    </Box>
                    <Typography variant="caption" color="secondary" sx={{ mt: 2 }}>
                      {t(`portfolio.spaces.${card.space}`)}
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
      ) : null}

      <CommissionCta
        eyebrow={t('commissionCta.portfolioDetail.eyebrow')}
        headline={t('commissionCta.portfolioDetail.headline')}
        linkLabel={t('commissionCta.portfolioDetail.linkLabel')}
        note={t('commissionCta.portfolioDetail.note')}
      />
    </PageWrapper>
  );
}

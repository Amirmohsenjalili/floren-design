import { Box, Stack, Typography } from '@mui/material';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import { Link as RouterLink, useSearchParams } from 'react-router-dom';
import { Container, SmartImage } from '@/components/common';
import { useLanguage } from '@/hooks';
import {
  PORTFOLIO_VIEWS,
  isOccasionFilter,
  isPortfolioView,
  isSpaceFilter,
  listPortfolioProjects,
  listSpaceCards,
  occasionsWithProjects,
  portfolioProjectPath,
  spacesWithShots,
  type OccasionFilter,
  type PORTFOLIO_PROJECTS,
  type PortfolioSpaceCard,
  type PortfolioView,
  type SpaceFilter,
} from './projects';

const chipSx = (active: boolean) =>
  ({
    flex: '0 0 auto',
    appearance: 'none',
    px: 1.75,
    py: 1,
    minHeight: 40,
    border: '1px solid',
    borderColor: active ? 'primary.main' : 'divider',
    bgcolor: active ? 'primary.main' : 'transparent',
    color: active ? 'primary.contrastText' : 'text.primary',
    font: 'inherit',
    fontSize: '0.875rem',
    cursor: 'pointer',
    whiteSpace: 'nowrap',
    '&:hover': {
      borderColor: 'primary.main',
      color: active ? 'primary.contrastText' : 'primary.main',
    },
    '&:focus-visible': {
      outline: '1px solid',
      outlineColor: 'primary.main',
      outlineOffset: 3,
    },
  }) as const;

function WorkCard({
  to,
  image,
  eyebrow,
  title,
  meta,
  featured = false,
}: {
  to: string;
  image: string;
  eyebrow: string;
  title: string;
  meta: string;
  featured?: boolean;
}) {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';
  const Arrow = isFa ? ArrowLeft : ArrowRight;

  return (
    <Box component="article" sx={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
      <Box
        component={RouterLink}
        to={to}
        sx={{
          display: 'flex',
          flexDirection: 'column',
          minWidth: 0,
          textDecoration: 'none',
          color: 'inherit',
          '&:hover img': { transform: 'scale(1.04)' },
          '&:hover .project-open': { color: 'primary.main' },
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
            bgcolor: 'background.paper',
            width: '100%',
            aspectRatio: featured ? { xs: '4 / 5', md: '16 / 9' } : '4 / 5',
            '& img': {
              width: '100%',
              height: '100%',
              maxWidth: 'none',
              transition: 'transform 560ms ease',
            },
          }}
        >
          <SmartImage
            src={image}
            alt={`${title} — ${eyebrow} — ${meta}`}
            sizes={featured ? '100vw' : '(max-width: 900px) 100vw, 30vw'}
            sx={{ width: '100%', height: '100%' }}
          />
        </Box>

        <Stack spacing={1} sx={{ pt: { xs: 2, md: featured ? 3 : 2.25 }, maxWidth: featured ? 720 : 'none' }}>
          <Typography variant="caption" color="secondary">
            {eyebrow}
          </Typography>
          <Typography component="h3" variant={featured ? 'h2' : 'h4'}>
            {title}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {meta}
          </Typography>
          <Stack
            className="project-open"
            direction="row"
            spacing={1}
            sx={{ alignItems: 'center', pt: 0.5, color: 'text.primary' }}
          >
            <Typography sx={{ m: 0, fontSize: '0.875rem' }}>{t('portfolio.gallery.open')}</Typography>
            <Arrow size={15} strokeWidth={1.5} aria-hidden />
          </Stack>
        </Stack>
      </Box>
    </Box>
  );
}

function ProjectCard({
  project,
  featured = false,
}: {
  project: (typeof PORTFOLIO_PROJECTS)[number];
  featured?: boolean;
}) {
  const { t } = useTranslation();
  return (
    <WorkCard
      featured={featured}
      to={portfolioProjectPath(project.id)}
      image={project.image}
      eyebrow={t(`portfolio.occasions.${project.occasion}`)}
      title={t(`portfolio.gallery.items.${project.id}.title`)}
      meta={t(`portfolio.gallery.items.${project.id}.kind`)}
    />
  );
}

function SpaceCard({ card, featured = false }: { card: PortfolioSpaceCard; featured?: boolean }) {
  const { t } = useTranslation();
  return (
    <WorkCard
      featured={featured}
      to={portfolioProjectPath(card.projectId)}
      image={card.image}
      eyebrow={t(`portfolio.spaces.${card.space}`)}
      title={t(`portfolio.gallery.items.${card.projectId}.title`)}
      meta={t(`portfolio.gallery.items.${card.projectId}.kind`)}
    />
  );
}

/** Portfolio lookbook with two primary sorts: full projects, and photographed spaces. */
export function Gallery() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';
  const [params, setParams] = useSearchParams();
  const requestedView = params.get('view');
  const view: PortfolioView = isPortfolioView(requestedView) ? requestedView : 'spaces';
  const requestedOccasion = params.get('occasion');
  const requestedSpace = params.get('space');
  const occasionFilter: OccasionFilter = isOccasionFilter(requestedOccasion) ? requestedOccasion : 'all';
  const spaceFilter: SpaceFilter = isSpaceFilter(requestedSpace) ? requestedSpace : 'all';

  const projects = useMemo(() => listPortfolioProjects(occasionFilter), [occasionFilter]);
  const spaceCards = useMemo(() => listSpaceCards(spaceFilter), [spaceFilter]);
  const occasionFilters = useMemo(() => ['all', ...occasionsWithProjects()] as const, []);
  const spaceFilters = useMemo(() => ['all', ...spacesWithShots()] as const, []);

  const itemCount = view === 'projects' ? projects.length : spaceCards.length;
  const countLabel = isFa
    ? `${itemCount.toLocaleString('fa-IR')} ${view === 'projects' ? 'پروژه' : 'فضا'}`
    : `${String(itemCount).padStart(2, '0')} ${view === 'projects' ? 'projects' : 'spaces'}`;

  const setView = (next: PortfolioView) => {
    setParams(next === 'spaces' ? { view: 'spaces' } : { view: 'projects' }, { replace: true });
  };

  const setOccasion = (next: OccasionFilter) => {
    setParams(next === 'all' ? { view: 'projects' } : { view: 'projects', occasion: next }, { replace: true });
  };

  const setSpace = (next: SpaceFilter) => {
    setParams(next === 'all' ? { view: 'spaces' } : { view: 'spaces', space: next }, { replace: true });
  };

  return (
    <Box
      component="section"
      aria-labelledby="portfolio-gallery-heading"
      sx={{
        bgcolor: 'background.default',
        pt: { xs: 6.5, md: 10 },
        pb: { xs: 6, md: 8 },
      }}
    >
      <Container>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            gap: 2,
            mb: { xs: 2, md: 2.75 },
          }}
        >
          <Typography
            id="portfolio-gallery-heading"
            component="h2"
            variant="caption"
            color="secondary"
            sx={{ m: 0, fontWeight: 400 }}
          >
            {t('portfolio.gallery.label')}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {countLabel}
          </Typography>
        </Box>
        <Box aria-hidden sx={{ width: '100%', height: '1px', bgcolor: 'divider', mb: { xs: 2.5, md: 3 } }} />

        <Box
          component="nav"
          aria-label={t('portfolio.gallery.viewLabel')}
          sx={{ display: 'flex', gap: 1, mb: { xs: 2, md: 2.5 } }}
        >
          {PORTFOLIO_VIEWS.map((mode) => (
            <Box
              key={mode}
              component="button"
              type="button"
              onClick={() => setView(mode)}
              aria-pressed={view === mode}
              sx={chipSx(view === mode)}
            >
              {t(`portfolio.views.${mode}`)}
            </Box>
          ))}
        </Box>

        <Box
          component="nav"
          aria-label={view === 'projects' ? t('portfolio.gallery.occasionFilter') : t('portfolio.gallery.spaceFilter')}
          sx={{
            display: 'flex',
            gap: 1,
            overflowX: 'auto',
            pb: 0.5,
            mb: { xs: 3.5, md: 5 },
            scrollbarWidth: 'none',
            '&::-webkit-scrollbar': { display: 'none' },
          }}
        >
          {view === 'projects'
            ? occasionFilters.map((occasion) => (
                <Box
                  key={occasion}
                  component="button"
                  type="button"
                  onClick={() => setOccasion(occasion)}
                  aria-pressed={occasionFilter === occasion}
                  sx={chipSx(occasionFilter === occasion)}
                >
                  {occasion === 'all' ? t('portfolio.occasions.all') : t(`portfolio.occasions.${occasion}`)}
                </Box>
              ))
            : spaceFilters.map((space) => (
                <Box
                  key={space}
                  component="button"
                  type="button"
                  onClick={() => setSpace(space)}
                  aria-pressed={spaceFilter === space}
                  sx={chipSx(spaceFilter === space)}
                >
                  {space === 'all' ? t('portfolio.spaces.all') : t(`portfolio.spaces.${space}`)}
                </Box>
              ))}
        </Box>

        {view === 'projects' && projects[0] ? (
          <Stack spacing={{ xs: 5, md: 7 }}>
            <ProjectCard project={projects[0]} featured />
            {projects.length > 1 ? (
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, minmax(0, 1fr))' },
                  gap: { xs: 4, md: 3.5 },
                }}
              >
                {projects.slice(1).map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </Box>
            ) : null}
          </Stack>
        ) : null}

        {view === 'spaces' && spaceCards[0] ? (
          <Stack spacing={{ xs: 5, md: 7 }}>
            <SpaceCard card={spaceCards[0]} featured />
            {spaceCards.length > 1 ? (
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, minmax(0, 1fr))' },
                  gap: { xs: 4, md: 3.5 },
                }}
              >
                {spaceCards.slice(1).map((card) => (
                  <SpaceCard key={`${card.projectId}-${card.space}`} card={card} />
                ))}
              </Box>
            ) : null}
          </Stack>
        ) : null}

        {itemCount === 0 ? (
          <Typography color="text.secondary">{t('portfolio.gallery.empty')}</Typography>
        ) : null}
      </Container>
    </Box>
  );
}

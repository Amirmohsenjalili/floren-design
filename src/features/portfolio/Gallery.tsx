import { Box, Stack, Typography } from '@mui/material';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link as RouterLink } from 'react-router-dom';
import { Container, SmartImage } from '@/components/common';
import { useLanguage } from '@/hooks';
import { PORTFOLIO_PROJECTS, portfolioProjectPath } from './projects';

function ProjectCard({
  id,
  image,
  featured = false,
}: {
  id: (typeof PORTFOLIO_PROJECTS)[number]['id'];
  image: string;
  featured?: boolean;
}) {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';
  const title = t(`portfolio.gallery.items.${id}.title`);
  const kind = t(`portfolio.gallery.items.${id}.kind`);
  const Arrow = isFa ? ArrowLeft : ArrowRight;

  return (
    <Box component="article" sx={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
    <Box
      component={RouterLink}
      to={portfolioProjectPath(id)}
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
          alt={`${title} — ${kind}`}
          sizes={featured ? '100vw' : '(max-width: 900px) 100vw, 30vw'}
          sx={{ width: '100%', height: '100%' }}
        />
      </Box>

      <Stack spacing={1} sx={{ pt: { xs: 2, md: featured ? 3 : 2.25 }, maxWidth: featured ? 720 : 'none' }}>
        <Typography variant="caption" color="secondary">
          {t(`portfolio.gallery.items.${id}.index`)}
        </Typography>
        <Typography component="h3" variant={featured ? 'h2' : 'h4'}>
          {title}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {t(`portfolio.gallery.items.${id}.kind`)}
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

/** Portfolio lookbook — featured opening project, then an even grid. */
export function Gallery() {
  const { t } = useTranslation();
  const [featured, ...rest] = PORTFOLIO_PROJECTS;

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
            {t('portfolio.gallery.count')}
          </Typography>
        </Box>
        <Box aria-hidden sx={{ width: '100%', height: '1px', bgcolor: 'divider', mb: { xs: 3.5, md: 5 } }} />

        <Stack spacing={{ xs: 5, md: 7 }}>
          <ProjectCard id={featured.id} image={featured.image} featured />
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, minmax(0, 1fr))' },
              gap: { xs: 4, md: 3.5 },
            }}
          >
            {rest.map((project) => (
              <ProjectCard key={project.id} id={project.id} image={project.image} />
            ))}
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}

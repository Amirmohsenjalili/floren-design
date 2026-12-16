import { Box, Typography } from '@mui/material';
import { ArrowDown } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link as RouterLink } from 'react-router-dom';
import { Container, ImageFrame } from '@/components/common';
import { portfolioDetailPath } from '@/constants/routes';
import { useLanguage } from '@/hooks';

const PROJECTS = [
  { id: '01', slug: 'villa-aurelia', image: '/portfolio/01.png', ratio: 392 / 480 },
  { id: '02', slug: 'the-olive-room', image: '/portfolio/02.png', ratio: 392 / 430 },
  { id: '03', slug: 'palazzo-nero', image: '/portfolio/03.png', ratio: 392 / 420 },
  { id: '04', slug: 'stillness-in-white', image: '/portfolio/04.png', ratio: 392 / 400 },
  { id: '05', slug: 'the-long-table', image: '/portfolio/05.png', ratio: 392 / 520 },
  { id: '06', slug: 'ceremony-of-light', image: '/portfolio/06.png', ratio: 392 / 480 },
  { id: '07', slug: 'casa-livia', image: '/portfolio/07.png', ratio: 392 / 460 },
  { id: '08', slug: 'a-garden-indoors', image: '/portfolio/08.png', ratio: 392 / 420 },
  { id: '09', slug: 'nine-branches', image: '/portfolio/09.png', ratio: 392 / 480 },
] as const;

/** Pencil Portfolio Gallery — project grid without filter tabs (u68RU / TFACs / O986Bm). */
export function Gallery() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';

  return (
    <Box
      component="section"
      aria-label={t('portfolio.gallery.label')}
      sx={{
        bgcolor: 'background.default',
        pt: { xs: 2, md: 1 },
        pb: { xs: 6, md: 8 },
      }}
    >
      <Container>
        <Box
          component="ul"
          sx={{
            m: 0,
            p: 0,
            listStyle: 'none',
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' },
            columnGap: { md: 5 },
            rowGap: { xs: 4.5, md: 5.5 },
            alignItems: 'start',
          }}
        >
          {PROJECTS.map((project) => (
            <Box key={project.id} component="li">
              <Box
                component={RouterLink}
                to={portfolioDetailPath(project.slug)}
                sx={{
                  display: 'block',
                  textDecoration: 'none',
                  color: 'inherit',
                  transition: (theme) =>
                    theme.transitions.create('opacity', {
                      duration: theme.transitions.duration.short,
                    }),
                  '&:hover': { opacity: 0.88 },
                  '&:focus-visible': {
                    outline: '1px solid',
                    outlineColor: 'primary.main',
                    outlineOffset: 4,
                  },
                }}
              >
                <ImageFrame
                  src={project.image}
                  alt={t(`portfolio.gallery.items.${project.id}.title`)}
                  ratio={project.ratio}
                />
                <Typography
                  component="p"
                  sx={{
                    m: 0,
                    mt: { xs: 2, md: 2.25 },
                    mb: 0.75,
                    fontFamily: 'inherit',
                    fontSize: { xs: isFa ? '0.5625rem' : '0.5rem', md: isFa ? '0.5625rem' : '0.53125rem' },
                    letterSpacing: isFa ? 0 : '0.15em',
                    textTransform: isFa ? 'none' : 'uppercase',
                    color: 'secondary.main',
                    lineHeight: 1.4,
                  }}
                >
                  {t(`portfolio.gallery.items.${project.id}.index`)}
                </Typography>
                <Typography
                  component="h2"
                  sx={{
                    m: 0,
                    mb: 1,
                    fontFamily: (theme) => theme.typography.h1.fontFamily,
                    fontWeight: isFa ? 400 : 300,
                    fontSize: { xs: isFa ? '1.25rem' : '1.375rem', md: isFa ? '1.5rem' : '1.5625rem' },
                    letterSpacing: isFa ? 0 : '-0.01em',
                    lineHeight: 1.2,
                    color: 'text.primary',
                  }}
                >
                  {t(`portfolio.gallery.items.${project.id}.title`)}
                </Typography>
                <Typography
                  component="p"
                  sx={{
                    m: 0,
                    fontFamily: 'inherit',
                    fontSize: { xs: isFa ? '0.5625rem' : '0.5rem', md: isFa ? '0.5625rem' : '0.53125rem' },
                    letterSpacing: isFa ? 0 : '0.14em',
                    textTransform: isFa ? 'none' : 'uppercase',
                    color: 'text.secondary',
                    lineHeight: 1.4,
                  }}
                >
                  {t(`portfolio.gallery.items.${project.id}.kind`)}
                </Typography>
              </Box>
            </Box>
          ))}
        </Box>

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
            mt: { xs: 5, md: 6 },
          }}
        >
          <Typography
            component="p"
            sx={{
              m: 0,
              fontFamily: 'inherit',
              fontSize: { xs: isFa ? '0.5625rem' : '0.5rem', md: isFa ? '0.5625rem' : '0.53125rem' },
              letterSpacing: isFa ? 0 : '0.15em',
              textTransform: isFa ? 'none' : 'uppercase',
              color: 'text.secondary',
              lineHeight: 1.4,
            }}
          >
            {t('portfolio.gallery.count')}
          </Typography>

          <Box
            component="span"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1.5,
              color: 'text.primary',
            }}
          >
            <Typography
              component="span"
              sx={{
                fontFamily: 'inherit',
                fontSize: { xs: isFa ? '0.625rem' : '0.5rem', md: isFa ? '0.625rem' : '0.625rem' },
                letterSpacing: isFa ? 0 : '0.16em',
                textTransform: isFa ? 'none' : 'uppercase',
                lineHeight: 1.2,
              }}
            >
              {t('portfolio.gallery.showMore')}
            </Typography>
            <ArrowDown size={14} strokeWidth={1.5} aria-hidden />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

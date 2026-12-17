import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Container, ImageFrame } from '@/components/common';
import { useLanguage } from '@/hooks';

const PROJECTS = [
  { id: '01', image: '/portfolio/01.webp' },
  { id: '02', image: '/portfolio/02.webp' },
  { id: '03', image: '/portfolio/03.webp' },
  { id: '04', image: '/portfolio/04.webp' },
  { id: '05', image: '/portfolio/05.webp' },
  { id: '06', image: '/portfolio/06.webp' },
  { id: '07', image: '/portfolio/07.webp' },
  { id: '08', image: '/portfolio/08.webp' },
  { id: '09', image: '/portfolio/09.webp' },
] as const;

/** Pencil Portfolio Gallery — project grid without filter tabs. */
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
                sx={{
                  display: 'block',
                  color: 'inherit',
                }}
              >
                <ImageFrame
                  src={project.image}
                  alt={t(`portfolio.gallery.items.${project.id}.title`)}
                />
                <Typography
                  component="p"
                  sx={{
                    m: 0,
                    mt: { xs: 2, md: 2.25 },
                    mb: 0.75,
                    fontFamily: 'inherit',
                    fontSize: {
                      xs: isFa ? '0.5625rem' : '0.5rem',
                      md: isFa ? '0.5625rem' : '0.53125rem',
                    },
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
                    fontSize: {
                      xs: isFa ? '1.25rem' : '1.375rem',
                      md: isFa ? '1.5rem' : '1.5625rem',
                    },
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
                    fontSize: {
                      xs: isFa ? '0.5625rem' : '0.5rem',
                      md: isFa ? '0.5625rem' : '0.53125rem',
                    },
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

        <Typography
          component="p"
          sx={{
            m: 0,
            mt: { xs: 5, md: 6 },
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
      </Container>
    </Box>
  );
}

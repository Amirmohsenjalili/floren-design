import { Box, Button, Stack, Typography } from '@mui/material';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link as RouterLink } from 'react-router-dom';
import { Container, SmartImage } from '@/components/common';
import { ROUTES } from '@/constants/routes';
import { portfolioProjectPath } from '@/features/portfolio/projects';
import { useLanguage } from '@/hooks';

const FEATURED = {
  src: '/home-hero.webp',
  key: '01',
} as const;

const GRID_ITEMS = [
  { src: '/selected-2.webp', key: '02' },
  { src: '/selected-3.webp', key: '03' },
  { src: '/selected-4.webp', key: '04' },
] as const;

function WorkCard({
  src,
  index,
  title,
  description,
  projectId,
  featured = false,
}: {
  src: string;
  index: string;
  title: string;
  description: string;
  projectId: string;
  featured?: boolean;
}) {
  return (
    <Box
      component="article"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minWidth: 0,
      }}
    >
    <Box
      component={RouterLink}
      to={portfolioProjectPath(projectId)}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minWidth: 0,
        textDecoration: 'none',
        color: 'inherit',
        '&:hover img': {
          transform: 'scale(1.04)',
        },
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
          minWidth: 0,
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
          src={src}
          alt={title}
          sizes={featured ? '100vw' : '(max-width: 900px) 100vw, 30vw'}
          sx={{ width: '100%', height: '100%' }}
        />
      </Box>

      <Stack
        spacing={1.25}
        sx={{
          minWidth: 0,
          pt: { xs: 2, md: featured ? 3 : 2.25 },
          maxWidth: featured ? { md: 720 } : 'none',
        }}
      >
        <Typography variant="caption" color="secondary">
          {index}
        </Typography>
        <Typography component="h3" variant={featured ? 'h2' : 'h4'}>
          {title}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {description}
        </Typography>
      </Stack>
    </Box>
    </Box>
  );
}

export function SelectedWork() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';

  return (
    <Box
      component="section"
      aria-labelledby="home-selected-work-heading"
      sx={{
        bgcolor: 'background.default',
        pt: { xs: 6.5, md: 12 },
        pb: { xs: 5, md: 8 },
      }}
    >
      <Container>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            gap: 2,
            mb: { xs: 2, md: 2.75 },
          }}
        >
          <Typography
            id="home-selected-work-heading"
            component="h2"
            sx={{
              m: 0,
              fontFamily: 'inherit',
              fontSize: '0.8125rem',
              fontWeight: 400,
              letterSpacing: isFa ? 0 : '0.12em',
              textTransform: isFa ? 'none' : 'uppercase',
              color: 'secondary.main',
            }}
          >
            {t('home.selectedWork.label')}
          </Typography>
          <Typography
            component="p"
            sx={{
              m: 0,
              fontSize: '0.8125rem',
              color: 'text.secondary',
              textAlign: 'end',
            }}
          >
            {t('home.selectedWork.index')}
          </Typography>
        </Box>

        <Box aria-hidden sx={{ width: '100%', height: '1px', bgcolor: 'divider', mb: { xs: 3.5, md: 5 } }} />

        <Stack spacing={{ xs: 5, md: 7 }}>
          <WorkCard
            featured
            src={FEATURED.src}
            index={t('home.selectedWork.items.01.index')}
            title={t('home.selectedWork.items.01.title')}
            description={t('home.selectedWork.items.01.description')}
            projectId="01"
          />

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(3, minmax(0, 1fr))' },
              gap: { xs: 4, md: 3.5 },
            }}
          >
            {GRID_ITEMS.map((item) => (
              <WorkCard
                key={item.key}
                src={item.src}
                index={t(`home.selectedWork.items.${item.key}.index`)}
                title={t(`home.selectedWork.items.${item.key}.title`)}
                description={t(`home.selectedWork.items.${item.key}.description`)}
                projectId={item.key}
              />
            ))}
          </Box>
        </Stack>

        <Box sx={{ mt: { xs: 5, md: 6 } }}>
          <Button
            component={RouterLink}
            to={ROUTES.portfolio}
            variant="outlined"
            endIcon={
              isFa ? (
                <ArrowLeft size={16} strokeWidth={1.5} aria-hidden />
              ) : (
                <ArrowRight size={16} strokeWidth={1.5} aria-hidden />
              )
            }
            sx={{
              minHeight: 48,
              px: 2.75,
              borderColor: 'primary.main',
              color: 'primary.main',
              fontSize: '0.875rem',
              fontWeight: 500,
              letterSpacing: isFa ? 0 : '0.08em',
              textTransform: isFa ? 'none' : 'uppercase',
              '&:hover': {
                borderColor: 'primary.dark',
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
              },
            }}
          >
            {t('home.selectedWork.viewAll')}
          </Button>
        </Box>
      </Container>
    </Box>
  );
}

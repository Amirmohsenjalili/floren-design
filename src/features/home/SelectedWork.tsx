import { Column } from '@/components/common/Column';
import { Grid } from '@/components/common/Grid';
import { useLanguage } from '@/hooks';
import { Box, Container, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

import { useTranslation } from 'react-i18next';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ROUTES } from '@/constants/routes';

export function SelectedWork() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';

  return (
    <Box
      component="section"
      sx={{
        bgcolor: 'background.default',
        pt: { xs: 6.5, md: 13 },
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
            component="p"
            sx={{
              m: 0,
              fontFamily: (theme) => theme.typography.fontFamily,
              fontSize: {
                xs: isFa ? '0.65625rem' : '0.53125rem',
                md: isFa ? '0.65625rem' : '0.625rem',
              },
              fontWeight: 400,
              letterSpacing: isFa ? 0 : { xs: '0.16em', md: '0.175em' },
              textTransform: isFa ? 'none' : 'uppercase',
              color: 'secondary.main',
              lineHeight: 1.4,
            }}
          >
            {t('home.selectedWork.label')}
          </Typography>

          {t('home.selectedWork.index') ? (
            <Typography
              component="p"
              sx={{
                m: 0,
                fontFamily: (theme) => theme.typography.fontFamily,
                fontSize: {
                  xs: isFa ? '0.59375rem' : '0.5rem',
                  md: isFa ? '0.59375rem' : '0.59375rem',
                },
                fontWeight: 400,
                letterSpacing: isFa ? 0 : { xs: '0.14em', md: '0.15em' },
                textTransform: isFa ? 'none' : 'uppercase',
                color: 'secondary.main',
                lineHeight: 1.4,
                textAlign: 'end',
                maxWidth: { md: 480 },
              }}
            >
              {t('home.selectedWork.index')}
            </Typography>
          ) : null}
        </Box>
        <Box
          aria-hidden
          sx={{
            width: '100%',
            height: '1px',
            bgcolor: 'divider',
            mb: { xs: 3.5, md: 5.5 },
          }}
        />
        <Grid spacing={4}>
          <Column size={{ xs: 12, md: 8 }}>
            <Box
              component="img"
              src="/selected-1.png"
              alt={t('home.selectedWork.items.01.title')}
              loading="lazy"
              sx={{
                display: 'block',
                width: '100%',
                height: '80%',
                objectFit: 'cover',
              }}
            />
          </Column>
          <Column size={{ xs: 12, md: 4 }}>
            <Stack spacing={2} sx={{ justifyContent: 'space-between', height: { md: '80%' } }}>
              <Typography variant="caption" color="secondary">
                {t('home.selectedWork.items.01.index')}
              </Typography>
              <Stack spacing={2}>
                <Typography variant="h2">{t('home.selectedWork.items.01.title')}</Typography>
                <Typography variant="body1">
                  {t('home.selectedWork.items.01.description')}
                </Typography>
              </Stack>
            </Stack>
          </Column>
          <Column size={{ xs: 12, md: 3 }}>
            <Stack spacing={2} sx={{ justifyContent: 'space-between', height: '90%' }}>
              <Typography variant="caption" color="secondary">
                {t('home.selectedWork.items.02.index')}
              </Typography>
              <Stack spacing={2}>
                <Typography variant="h2">{t('home.selectedWork.items.02.title')}</Typography>
                <Typography variant="body1">
                  {t('home.selectedWork.items.02.description')}
                </Typography>
              </Stack>
            </Stack>
          </Column>
          <Column size={{ xs: 12, md: 3 }}>
            <Box
              component="img"
              src="/selected-3.png"
              alt={t('home.hero.imageAlt')}
              fetchPriority="high"
              sx={{
                display: 'block',
                width: '100%',
                height: '90%',
                objectFit: 'cover',
              }}
            />
          </Column>

          <Column size={{ xs: 12, md: 3 }}>
            <Box
              component="img"
              src="/selected-2.png"
              alt={t('home.hero.imageAlt')}
              fetchPriority="high"
              sx={{
                display: 'block',
                width: '100%',
                height: '80%',
                objectFit: 'cover',
              }}
            />
          </Column>
          <Column size={{ xs: 12, md: 3 }}>
            <Stack spacing={2} sx={{ justifyContent: 'space-between', height: '80%' }}>
              <Typography variant="caption" color="secondary">
                {t('home.selectedWork.items.03.index')}
              </Typography>
              <Stack spacing={2}>
                <Typography variant="h2">{t('home.selectedWork.items.03.title')}</Typography>
                <Typography variant="body1">
                  {t('home.selectedWork.items.03.description')}
                </Typography>
              </Stack>
            </Stack>
          </Column>
          <Column size={{ xs: 12, md: 6 }}>
            <Stack spacing={2} sx={{ justifyContent: 'space-between', height: '70%' }}>
              <Typography variant="caption" color="secondary">
                {t('home.selectedWork.items.04.index')}
              </Typography>
              <Stack spacing={2}>
                <Typography variant="h2">{t('home.selectedWork.items.04.title')}</Typography>
                <Typography variant="body1">
                  {t('home.selectedWork.items.04.description')}
                </Typography>
              </Stack>
            </Stack>
          </Column>
          <Column size={{ xs: 12, md: 6 }}>
            <Box
              component="img"
              src="/selected-4.png"
              alt={t('home.hero.imageAlt')}
              fetchPriority="high"
              sx={{
                display: 'block',
                width: '100%',
                height: '70%',
                objectFit: 'cover',
              }}
            />
          </Column>
        </Grid>
        <Box
          sx={{
            mb: { xs: 4 },
            borderBlockStart: '1px solid',
            borderColor: 'divider',
          }}
        />
        <Box
          component={RouterLink}
          to={ROUTES.portfolio}
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 1.5,
            textDecoration: 'none',
            color: 'text.primary',
            transition: (theme) =>
              theme.transitions.create('color', {
                duration: theme.transitions.duration.short,
              }),
            '&:hover': { color: 'secondary.main' },
            '&:focus-visible': {
              outline: '1px solid',
              outlineColor: 'primary.main',
              outlineOffset: 4,
            },
          }}
        >
          <Typography
            component="span"
            sx={{
              fontFamily: (theme) => theme.typography.fontFamily,
              fontSize: {
                xs: isFa ? '0.6875rem' : '0.53125rem',
                md: isFa ? '0.6875rem' : '0.65625rem',
              },
              fontWeight: 400,
              letterSpacing: isFa ? 0 : '0.16em',
              textTransform: isFa ? 'none' : 'uppercase',
              lineHeight: 1.2,
            }}
          >
            {t('home.selectedWork.viewAll')}
          </Typography>
          {isFa ? (
            <ArrowLeft size={16} strokeWidth={1.5} aria-hidden />
          ) : (
            <ArrowRight size={16} strokeWidth={1.5} aria-hidden />
          )}
        </Box>
      </Container>
    </Box>
  );
}

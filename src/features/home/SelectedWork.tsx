import { Box, Stack, Typography } from '@mui/material';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link as RouterLink } from 'react-router-dom';
import { Container } from '@/components/common';
import { ROUTES } from '@/constants/routes';
import { useLanguage } from '@/hooks';
import { responsiveWebp } from '@/utils/images';

function WorkMeta({
  index,
  title,
  description,
  height,
}: {
  index: string;
  title: string;
  description: string;
  height?: string | { md?: string };
}) {
  return (
    <Stack spacing={2} sx={{ justifyContent: 'space-between', height }}>
      <Typography variant="caption" color="secondary">
        {index}
      </Typography>
      <Stack spacing={2}>
        <Typography variant="h2">{title}</Typography>
        <Typography variant="body1">{description}</Typography>
      </Stack>
    </Stack>
  );
}

export function SelectedWork() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';
  const img01 = responsiveWebp('/home-hero.webp');
  const img02 = responsiveWebp('/selected-3.webp');
  const img03 = responsiveWebp('/selected-2.webp');
  const img04 = responsiveWebp('/selected-4.webp');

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

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(12, minmax(0, 1fr))' },
            gap: 4,
          }}
        >
          <Box
            component="img"
            src={img01.src}
            srcSet={img01.srcSet}
            sizes="(max-width: 900px) 100vw, 66vw"
            alt={t('home.selectedWork.items.01.title')}
            loading="lazy"
            decoding="async"
            sx={{
              display: 'block',
              gridColumn: { md: 'span 8' },
              width: '100%',
              height: '80%',
              objectFit: 'cover',
            }}
          />
          <Box sx={{ gridColumn: { md: 'span 4' } }}>
            <WorkMeta
              index={t('home.selectedWork.items.01.index')}
              title={t('home.selectedWork.items.01.title')}
              description={t('home.selectedWork.items.01.description')}
              height={{ md: '80%' }}
            />
          </Box>

          <Box sx={{ gridColumn: { md: 'span 3' } }}>
            <WorkMeta
              index={t('home.selectedWork.items.02.index')}
              title={t('home.selectedWork.items.02.title')}
              description={t('home.selectedWork.items.02.description')}
              height="90%"
            />
          </Box>
          <Box
            component="img"
            src={img02.src}
            srcSet={img02.srcSet}
            sizes="(max-width: 900px) 100vw, 25vw"
            alt={t('home.selectedWork.items.02.title')}
            loading="lazy"
            decoding="async"
            sx={{
              display: 'block',
              gridColumn: { md: 'span 3' },
              width: '100%',
              height: '90%',
              objectFit: 'cover',
            }}
          />
          <Box
            component="img"
            src={img03.src}
            srcSet={img03.srcSet}
            sizes="(max-width: 900px) 100vw, 25vw"
            alt={t('home.selectedWork.items.03.title')}
            loading="lazy"
            decoding="async"
            sx={{
              display: 'block',
              gridColumn: { md: 'span 3' },
              width: '100%',
              height: '80%',
              objectFit: 'cover',
            }}
          />
          <Box sx={{ gridColumn: { md: 'span 3' } }}>
            <WorkMeta
              index={t('home.selectedWork.items.03.index')}
              title={t('home.selectedWork.items.03.title')}
              description={t('home.selectedWork.items.03.description')}
              height="80%"
            />
          </Box>

          <Box sx={{ gridColumn: { md: 'span 6' } }}>
            <WorkMeta
              index={t('home.selectedWork.items.04.index')}
              title={t('home.selectedWork.items.04.title')}
              description={t('home.selectedWork.items.04.description')}
              height="70%"
            />
          </Box>
          <Box
            component="img"
            src={img04.src}
            srcSet={img04.srcSet}
            sizes="(max-width: 900px) 100vw, 50vw"
            alt={t('home.selectedWork.items.04.title')}
            loading="lazy"
            decoding="async"
            sx={{
              display: 'block',
              gridColumn: { md: 'span 6' },
              width: '100%',
              height: '70%',
              objectFit: 'cover',
            }}
          />
        </Box>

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

import { Box, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { brandColors } from '@/app/theme/tokens';
import { SmartImage } from '@/components/common';

/** Pencil Studio Statement — olive band with portrait + copy. */
export function AboutUs() {
  const { t } = useTranslation();

  return (
    <Box
      component="section"
      aria-labelledby="home-about-heading"
      sx={{
        my: { xs: 6, md: 10 },
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 0.9fr) minmax(0, 1.1fr)' },
        alignItems: { xs: 'stretch', md: 'center' },
        bgcolor: brandColors.olive,
        color: brandColors.ivory,
      }}
    >
      <Box
        sx={{
          overflow: 'hidden',
          minWidth: 0,
          width: { xs: '100%', md: 'auto' },
          aspectRatio: { xs: '4 / 5', md: '4 / 5' },
          height: { md: 640 },
          mx: { md: 6 },
          my: { md: 6 },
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
          src="/about-atelier.webp"
          sizes="(max-width: 900px) 100vw, 42vw"
          alt={t('about.atelierImageAlt')}
          sx={{
            display: 'block',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </Box>

      <Stack spacing={{ xs: 3, md: 4 }} sx={{ p: { xs: 4, md: 8, lg: 10 } }}>
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          <Typography variant="caption" color="secondary">
            {t('home.aboutUs.num')}
          </Typography>
          <Box aria-hidden sx={{ width: 26, height: 1, bgcolor: 'rgba(179, 185, 162, 0.4)' }} />
          <Typography variant="caption" sx={{ color: '#B3B9A2' }}>
            {t('home.aboutUs.label')}
          </Typography>
        </Stack>

        <Typography id="home-about-heading" component="h2" variant="h4" sx={{ color: brandColors.ivory }}>
          {t('home.aboutUs.title')}
        </Typography>

        <Stack direction={{ xs: 'column', md: 'row' }} spacing={4}>
          <Typography variant="body1" sx={{ color: 'rgba(246, 242, 234, 0.82)' }}>
            {t('home.aboutUs.body')}
          </Typography>
          <Typography variant="body1" sx={{ color: 'rgba(246, 242, 234, 0.82)' }}>
            {t('home.aboutUs.description')}
          </Typography>
        </Stack>

        <Typography component="p" variant="body1" sx={{ color: brandColors.ivory, lineHeight: 1.9 }}>
          {t('home.aboutUs.body2')}
        </Typography>
      </Stack>
    </Box>
  );
}

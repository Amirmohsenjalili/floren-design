import { Box, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { brandColors } from '@/app/theme/tokens';
import { Column } from '@/components/common/Column';
import { Grid } from '@/components/common/Grid';

/** Pencil Studio Statement — olive band with portrait + copy. */
export function AboutUs() {
  const { t } = useTranslation();

  return (
    <Grid
      sx={{
        my: { xs: 6, md: 10 },
        bgcolor: brandColors.olive,
        color: brandColors.ivory,
        position: 'relative',
      }}
    >
      <Column size={{ xs: 12, md: 5 }}>
        <Box
          component="img"
          src="/about-atelier.png"
          alt={t('about.atelierImageAlt')}
          loading="lazy"
          sx={{
            display: 'block',
            width: '100%',
            maxHeight: { md: 940 },
            objectFit: 'cover',
          }}
        />
      </Column>

      <Column size={{ xs: 12, md: 7 }}>
        <Stack spacing={{ xs: 3, md: 4 }} sx={{ p: { xs: 4, md: 8, lg: 12 } }}>
          <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
            <Typography variant="caption" color="secondary">
              {t('home.aboutUs.num')}
            </Typography>
            <Box aria-hidden sx={{ width: 26, height: 1, bgcolor: 'rgba(179, 185, 162, 0.4)' }} />
            <Typography variant="caption" sx={{ color: '#B3B9A2' }}>
              {t('home.aboutUs.label')}
            </Typography>
          </Stack>

          <Typography variant="h4" sx={{ color: brandColors.ivory }}>
            {t('home.aboutUs.title')}
          </Typography>

          <Stack direction={{ xs: 'column', md: 'row' }} spacing={4}>
            <Typography variant="body2" sx={{ color: 'rgba(246, 242, 234, 0.7)' }}>
              {t('home.aboutUs.body')}
            </Typography>
            <Typography variant="body2" sx={{ color: 'rgba(246, 242, 234, 0.7)' }}>
              {t('home.aboutUs.description')}
            </Typography>
          </Stack>

          <Typography variant="h6" sx={{ color: brandColors.ivory }}>
            {t('home.aboutUs.body2')}
          </Typography>

          <Stack spacing={1} sx={{ pt: { xs: 1, md: 2 } }}>
            <Typography
              variant="h3"
              sx={{
                fontStyle: 'italic',
                color: brandColors.ivory,
                fontSize: { xs: '1.5rem', md: '1.5rem' },
              }}
            >
              {t('home.aboutUs.founder')}
            </Typography>
            <Typography variant="caption" sx={{ color: '#B3B9A2' }}>
              {t('home.aboutUs.role')}
            </Typography>
          </Stack>
        </Stack>
      </Column>
    </Grid>
  );
}

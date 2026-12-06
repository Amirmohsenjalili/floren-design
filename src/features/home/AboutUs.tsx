import { Column } from '@/components/common/Column';
import { Grid } from '@/components/common/Grid';
import { Box, Stack, Typography, useTheme } from '@mui/material';
import { useTranslation } from 'react-i18next';

export function AboutUs({ isDesktop }: { isDesktop: boolean }) {
  const { t } = useTranslation();
  const theme = useTheme();
  const isDarkMode = theme.palette.mode === 'dark';
  return (
    <Grid
      sx={{
        my: 10,
        bgcolor: !isDarkMode ? theme.palette.primary.main : theme.palette.background.default,
        color: !isDarkMode ? theme.palette.primary.contrastText : theme.palette.primary.light,
        position: 'relative',
        maxHeight: isDesktop ? 940 : null,
      }}
    >
      <Column size={{ sx: 12, md: 5, maxHeight: '100%' }}>
        <Box
          component="img"
          src="/about-atelier.png"
          alt={t('about.atelierImageAlt')}
          fetchPriority="low"
          sx={{
            width: '100%',
            maxHeight: '940px',
            objectFit: 'cover',
          }}
        />
      </Column>
      <Column size={{ sx: 12, md: 7 }}>
        <Stack spacing={isDesktop ? 8 : 4} sx={{ p: isDesktop ? 12 : 6 }}>
          <Stack spacing={2} direction={'row'} sx={{ alignItems: 'center' }}>
            <Typography variant="caption" color={'secondary'}>
              {t('home.aboutUs.num')}
            </Typography>
            <Box
              sx={{
                width: '5%',
                height: '1px',
                bgcolor: isDarkMode ? 'divider' : 'primary.light',
              }}
            />
            <Typography variant="caption" color={theme.palette.primary.dark}>
              {t('home.aboutUs.label')}
            </Typography>
          </Stack>
          <Typography variant="h4">{t('home.aboutUs.title')}</Typography>
          <Box
            sx={{
              width: '100%',
              height: '1px',
              bgcolor: isDarkMode ? 'divider' : 'primary.light',
            }}
          />

          <Stack direction={isDesktop ? 'row' : 'column'} spacing={4}>
            <Typography variant="body2">{t('home.aboutUs.body')}</Typography>
            <Typography variant="body2">{t('home.aboutUs.description')}</Typography>
          </Stack>
          <Stack
            sx={{ position: isDesktop ? 'absolute' : 'unset', bottom: 50 }}
            spacing={isDesktop ? 2 : 0}
          >
            <Typography variant="h3" sx={{ fontStyle: 'italic' }}>
              {t('home.aboutUs.founder')}
            </Typography>
            <Typography variant="body2" color="textDisabled">
              {t('home.aboutUs.role')}
            </Typography>
          </Stack>
        </Stack>
      </Column>
    </Grid>
  );
}

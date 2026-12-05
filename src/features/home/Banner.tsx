import { Stack, Typography, useMediaQuery, useTheme } from '@mui/material';
import { useTranslation } from 'react-i18next';

export function Banner() {
  const { t } = useTranslation();
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));

  return (
    <Stack
      sx={{
        minHeight: isDesktop ? '88px' : '72px',
        overflow: 'hidden',
        bgcolor: theme.palette.primary.main,
        color: theme.palette.primary.contrastText,
        alignItems: 'center',
        justifyContent: 'center',
      }}
      direction="row"
      spacing={2}
    >
      <Typography component="p">{t('home.banner.weddings')}</Typography>
      <Typography component="p">.</Typography>
      <Typography component="p">{t('home.banner.ceremonies')}</Typography>
      <Typography component="p">.</Typography>
      <Typography component="p">{t('home.banner.celebrations')}</Typography>
      <Typography component="p">.</Typography>
      <Typography component="p">{t('home.banner.eventsStyling')}</Typography>
    </Stack>
  );
}

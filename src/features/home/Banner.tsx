import { Stack, Typography, useTheme } from '@mui/material';
import { useTranslation } from 'react-i18next';

export function Banner() {
  const { t } = useTranslation();
  const theme = useTheme();

  return (
    <Stack
      sx={{
        minHeight: '88px',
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

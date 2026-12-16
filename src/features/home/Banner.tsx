import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/hooks';

/** Pencil Discipline Band — olive strip under the hero. */
export function Banner() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';

  return (
    <Box
      component="section"
      aria-label={t('home.banner.line')}
      sx={{
        minHeight: { xs: 72, md: 88 },
        px: { xs: 3, md: 10 },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'primary.main',
        color: 'primary.contrastText',
      }}
    >
      <Typography
        sx={{
          m: 0,
          fontFamily: 'inherit',
          fontSize: { xs: '0.5rem', md: isFa ? '0.65625rem' : '0.59375rem' },
          letterSpacing: isFa ? '0.02em' : { xs: '0.1em', md: '0.18em' },
          textTransform: isFa ? 'none' : 'uppercase',
          textAlign: 'center',
          lineHeight: 1.5,
          color: 'rgba(246, 242, 234, 0.85)',
        }}
      >
        {t('home.banner.line')}
      </Typography>
    </Box>
  );
}

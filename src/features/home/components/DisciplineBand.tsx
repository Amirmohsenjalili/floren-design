import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/hooks';

export function DisciplineBand() {
  const { t } = useTranslation('home');
  const { language } = useLanguage();
  const isFa = language === 'fa';

  return (
    <Box
      component="section"
      aria-label={t('discipline')}
      sx={{
        bgcolor: 'primary.main',
        color: 'primary.contrastText',
        py: { xs: 3, md: 4 },
        px: { xs: 3, md: 10 },
        textAlign: 'center',
      }}
    >
      <Typography
        sx={{
          m: 0,
          fontFamily: (theme) => theme.typography.fontFamily,
          fontSize: { xs: '0.625rem', md: isFa ? '0.65625rem' : '0.59375rem' },
          letterSpacing: isFa ? '0.02em' : '0.18em',
          textTransform: isFa ? 'none' : 'uppercase',
          lineHeight: 1.5,
          color: 'rgba(246, 242, 234, 0.85)',
        }}
      >
        {t('discipline')}
      </Typography>
    </Box>
  );
}

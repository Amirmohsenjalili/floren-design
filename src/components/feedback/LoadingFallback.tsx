import { Box, CircularProgress, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { brandColors } from '@/app/theme/tokens';

export function LoadingFallback() {
  const { t } = useTranslation();

  return (
    <Box
      role="status"
      aria-live="polite"
      data-masthead=""
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
        minHeight: '72svh',
        px: 3,
        bgcolor: brandColors.oliveDeep,
      }}
    >
      <CircularProgress size={28} thickness={2} sx={{ color: brandColors.ivory }} />
      <Typography sx={{ color: 'rgba(246, 242, 234, 0.8)', fontSize: '0.875rem' }}>{t('brand.name')}</Typography>
    </Box>
  );
}

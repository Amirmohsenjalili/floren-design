import { Box, CircularProgress, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';

export function LoadingFallback() {
  const { t } = useTranslation();

  return (
    <Box
      role="status"
      aria-live="polite"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 2,
        minHeight: '40vh',
        px: 3,
      }}
    >
      <CircularProgress size={28} thickness={2} color="primary" />
      <Typography variant="caption" color="text.secondary">
        {t('brand.name')}
      </Typography>
    </Box>
  );
}

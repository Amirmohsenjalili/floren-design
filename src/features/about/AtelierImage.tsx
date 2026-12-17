import { Box } from '@mui/material';
import { useTranslation } from 'react-i18next';

/** Pencil Atelier Image — full-bleed band under the About header. */
export function AtelierImage() {
  const { t } = useTranslation();

  return (
    <Box
      component="section"
      aria-label={t('about.atelierImageAlt')}
      sx={{
        width: '100%',
        height: { xs: 320, sm: 480, md: 760 },
        overflow: 'hidden',
        bgcolor: 'background.paper',
      }}
    >
      <Box
        component="img"
        src="/about-atelier.webp"
        alt={t('about.atelierImageAlt')}
        sx={{
          display: 'block',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: 'center',
        }}
      />
    </Box>
  );
}

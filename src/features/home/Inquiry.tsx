import { Box, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { ContactPrompt, SmartImage } from '@/components/common';
import { useLanguage } from '@/hooks';

export function Inquiry() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';

  return (
    <Box
      component="section"
      aria-labelledby="home-inquiry-heading"
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 0.9fr) minmax(0, 1.1fr)' },
        alignItems: { xs: 'stretch', md: 'center' },
        bgcolor: 'background.default',
      }}
    >
      <Box
        sx={{
          overflow: 'hidden',
          minWidth: 0,
          width: { xs: '100%', md: 'auto' },
          aspectRatio: '4 / 5',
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
          src="/Inquiry.webp"
          alt={t('home.inquiry.title')}
          sizes="(max-width: 900px) 100vw, 42vw"
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </Box>

      <Stack spacing={4} sx={{ px: { xs: 3, md: 6, lg: 8 }, py: { xs: 6, md: 10 } }}>
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          <Typography variant="caption" color="secondary">
            {t('home.inquiry.num')}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {t('home.inquiry.label')}
          </Typography>
        </Stack>

        <Typography
          id="home-inquiry-heading"
          component="h2"
          variant="h3"
          sx={{ fontStyle: isFa ? 'normal' : 'italic', maxWidth: 400 }}
        >
          {t('home.inquiry.title')}
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 400 }}>
          {t('home.inquiry.description')}
        </Typography>

        <ContactPrompt />
      </Stack>
    </Box>
  );
}

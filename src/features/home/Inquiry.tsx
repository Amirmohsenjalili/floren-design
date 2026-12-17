import { Box, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { InquiryForm } from '@/components/Form/InquiryForm';
import { useLanguage } from '@/hooks';

export function Inquiry() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';

  return (
    <Box
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: '5fr 7fr' },
      }}
    >
      <Box
        component="img"
        src="/Inquiry.webp"
        alt={t('home.inquiry.title')}
        loading="lazy"
        sx={{
          display: 'block',
          width: '100%',
          maxHeight: 1040,
          objectFit: 'cover',
        }}
      />

      <Stack spacing={4} sx={{ px: { xs: 3, md: 6, lg: 8 }, py: { xs: 6, md: 10 } }}>
        <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
          <Typography variant="caption" color="secondary">
            {t('home.inquiry.num')}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {t('home.inquiry.label')}
          </Typography>
        </Stack>

        <Typography variant="h3" sx={{ fontStyle: isFa ? 'normal' : 'italic', maxWidth: 400 }}>
          {t('home.inquiry.title')}
        </Typography>
        <Typography variant="caption" color="text.secondary" sx={{ maxWidth: 400 }}>
          {t('home.inquiry.description')}
        </Typography>

        <InquiryForm idPrefix="home" />
      </Stack>
    </Box>
  );
}

import { Box, Button, Stack, Typography } from '@mui/material';
import { Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CONTACT_INFO } from '@/constants/navigation';
import { useLanguage } from '@/hooks';
import { FieldLabel } from '@/components/Form/FormLabel';
import { Divider } from './Divider';

/** Temporary contact CTA while inquiry forms stay offline. */
export function ContactPrompt() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';

  return (
    <Box>
      <FieldLabel>{t('contactBody.formLabel')}</FieldLabel>
      <Divider sx={{ mt: 0.5, mb: { xs: 3.5, md: 4.5 } }} />

      <Stack spacing={2.5} sx={{ maxWidth: 440 }}>
        <Typography variant="body2" color="text.secondary">
          {t('contactBody.offline.note')}
        </Typography>

        <Button
          component="a"
          href={CONTACT_INFO.phoneHref}
          variant="contained"
          startIcon={<Phone size={15} strokeWidth={1.5} aria-hidden />}
          sx={{
            alignSelf: 'flex-start',
            borderRadius: 0,
            minHeight: 52,
            px: 3,
            fontSize: isFa ? '0.6875rem' : '0.625rem',
            letterSpacing: isFa ? 0 : '0.14em',
            textTransform: isFa ? 'none' : 'uppercase',
          }}
        >
          {t('contactBody.offline.call')}
        </Button>
      </Stack>
    </Box>
  );
}

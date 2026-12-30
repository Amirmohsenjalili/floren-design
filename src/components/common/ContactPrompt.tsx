import { Box, Button, Stack, Typography, useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CONTACT_INFO } from '@/constants/navigation';
import { useContactInfo, useLanguage } from '@/hooks';
import { FieldLabel } from '@/components/Form/FormLabel';
import { Divider } from './Divider';

/** Temporary contact CTA while inquiry forms stay offline. */
export function ContactPrompt() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));
  const { open } = useContactInfo();

  return (
    <Box>
      <FieldLabel>{t('contactBody.formLabel')}</FieldLabel>
      <Divider sx={{ mt: 0.5, mb: { xs: 3.5, md: 4.5 } }} />

      <Stack spacing={2.5} sx={{ maxWidth: 440 }}>
        <Typography variant="body1" color="text.secondary">
          {t('contactBody.offline.note')}
        </Typography>

        <Button
          {...(isDesktop
            ? { type: 'button' as const, onClick: open }
            : { component: 'a' as const, href: CONTACT_INFO.phoneHref })}
          variant="contained"
          startIcon={<Phone size={16} strokeWidth={1.5} aria-hidden />}
          sx={{
            alignSelf: 'flex-start',
            borderRadius: 0,
            minHeight: 52,
            px: 3.5,
            fontSize: '0.875rem',
            letterSpacing: isFa ? 0 : '0.08em',
            textTransform: isFa ? 'none' : 'uppercase',
          }}
        >
          {t('contactBody.offline.call')}
        </Button>
      </Stack>
    </Box>
  );
}

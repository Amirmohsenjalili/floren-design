import type { FormEvent, ReactNode } from 'react';
import { useState } from 'react';
import { Alert, Box, Button, CircularProgress, Snackbar, Stack, Typography } from '@mui/material';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Divider } from '@/components/common';
import { useLanguage } from '@/hooks';
import { inquiryFromFormData, submitInquiry } from '@/utils/submitInquiry';
import { FieldLabel } from './FormLabel';
import { UnderlineField } from './UnderlineField';

interface InquiryFormProps {
  /** Prefix field ids when the same form appears twice on a route tree (e.g. `home`). */
  idPrefix?: string;
  /** Optional lockup under the signoff (contact page). */
  footer?: ReactNode;
}

type SnackSeverity = 'success' | 'error';

/** Shared inquiry form — posts to atelier email via FormSubmit. */
export function InquiryForm({ idPrefix, footer }: InquiryFormProps) {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';
  const Arrow = isFa ? ArrowLeft : ArrowRight;
  const id = (name: string) => (idPrefix ? `${idPrefix}-${name}` : name);
  const [busy, setBusy] = useState(false);
  const [snack, setSnack] = useState<{ open: boolean; severity: SnackSeverity; message: string }>({
    open: false,
    severity: 'success',
    message: '',
  });

  function showSnack(severity: SnackSeverity, message: string) {
    setSnack({ open: true, severity, message });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) {
      return;
    }

    const form = event.currentTarget;
    const bot = String(new FormData(form).get('website') ?? '').trim();
    if (bot) {
      showSnack('success', t('contactBody.status.success'));
      return;
    }

    const payload = inquiryFromFormData(new FormData(form));
    setBusy(true);

    const result = await submitInquiry(payload);
    setBusy(false);

    if (result.ok) {
      form.reset();
      showSnack('success', t('contactBody.status.success'));
      return;
    }

    if (result.reason === 'validation') {
      showSnack('error', t('contactBody.status.validation'));
      return;
    }

    showSnack('error', t('contactBody.status.error'));
  }

  return (
    <Box>
      <FieldLabel>{t('contactBody.formLabel')}</FieldLabel>
      <Divider sx={{ mt: 0.5, mb: { xs: 3.5, md: 4.5 } }} />

      <Box component="form" noValidate onSubmit={handleSubmit}>
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            left: -9999,
            height: 0,
            overflow: 'hidden',
            opacity: 0,
          }}
        >
          <input tabIndex={-1} autoComplete="off" name="website" type="text" />
        </Box>

        <Stack spacing={{ xs: 3.5, md: 4 }}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3.5}>
            <Box sx={{ flex: 1 }}>
              <UnderlineField
                id={id('name')}
                name="name"
                label={t('contactBody.fields.name')}
                placeholder={t('contactBody.placeholders.name')}
                required
                disabled={busy}
              />
            </Box>
            <Box sx={{ flex: 1 }}>
              <UnderlineField
                id={id('email')}
                name="email"
                type="email"
                label={t('contactBody.fields.email')}
                placeholder={t('contactBody.placeholders.email')}
                required
                disabled={busy}
              />
            </Box>
          </Stack>

          <UnderlineField
            id={id('phone')}
            name="phone"
            type="tel"
            label={t('contactBody.fields.phone')}
            placeholder={t('contactBody.placeholders.phone')}
            required
            disabled={busy}
          />

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3.5}>
            <Box sx={{ flex: 1 }}>
              <UnderlineField
                id={id('date')}
                name="date"
                label={t('contactBody.fields.date')}
                placeholder={t('contactBody.placeholders.date')}
                disabled={busy}
              />
            </Box>
            <Box sx={{ flex: 1 }}>
              <UnderlineField
                id={id('location')}
                name="location"
                label={t('contactBody.fields.location')}
                placeholder={t('contactBody.placeholders.location')}
                disabled={busy}
              />
            </Box>
          </Stack>

          <UnderlineField
            id={id('occasion')}
            name="occasion"
            label={t('contactBody.fields.occasion')}
            placeholder={t('contactBody.placeholders.occasion')}
            disabled={busy}
          />

          <UnderlineField
            id={id('story')}
            name="story"
            label={t('contactBody.fields.story')}
            placeholder={t('contactBody.placeholders.story')}
            multiline
            disabled={busy}
          />

          <Stack
            direction="row"
            useFlexGap
            spacing={{ xs: 2, md: 3 }}
            sx={{ alignItems: 'center', flexWrap: 'wrap', pt: { xs: 1, md: 2 } }}
          >
            <Button
              type="submit"
              disabled={busy}
              endIcon={
                busy ? (
                  <CircularProgress size={15} color="inherit" aria-hidden />
                ) : (
                  <Arrow size={15} strokeWidth={1.5} aria-hidden />
                )
              }
              sx={{
                px: 3.5,
                py: 1.75,
                minHeight: 56,
                borderRadius: 0,
                bgcolor: 'primary.main',
                color: 'primary.contrastText',
                fontFamily: 'inherit',
                fontSize: isFa ? '0.6875rem' : '0.625rem',
                letterSpacing: isFa ? 0 : '0.175em',
                textTransform: isFa ? 'none' : 'uppercase',
                '&.Mui-disabled': {
                  bgcolor: 'primary.main',
                  color: 'primary.contrastText',
                  opacity: 0.7,
                },
              }}
            >
              {busy ? t('contactBody.status.sending') : t('contactBody.submit')}
            </Button>

            <Typography
              sx={{
                m: 0,
                fontFamily: 'inherit',
                fontSize: { xs: '0.6875rem', md: '0.75rem' },
                color: 'text.secondary',
              }}
            >
              {t('contactBody.submitNote')}
            </Typography>
          </Stack>
        </Stack>
      </Box>

      <Typography
        sx={{
          m: 0,
          mt: { xs: 5, md: 7 },
          fontFamily: (theme) => theme.typography.h1.fontFamily,
          fontSize: { xs: '1.375rem', md: '1.625rem' },
          fontStyle: 'italic',
          fontWeight: 400,
          color: 'text.secondary',
        }}
      >
        {t('contactBody.signoff')}
      </Typography>

      {footer}

      <Snackbar
        open={snack.open}
        autoHideDuration={6000}
        onClose={() => setSnack((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: 'bottom', horizontal: isFa ? 'left' : 'right' }}
      >
        <Alert
          severity={snack.severity}
          variant="filled"
          onClose={() => setSnack((prev) => ({ ...prev, open: false }))}
          sx={{
            borderRadius: 0,
            fontFamily: 'inherit',
            alignItems: 'center',
          }}
        >
          {snack.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

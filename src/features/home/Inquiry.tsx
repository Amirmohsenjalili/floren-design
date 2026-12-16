import { Box, Button, Divider, Stack, Typography } from '@mui/material';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Column } from '@/components/common/Column';
import { Grid } from '@/components/common/Grid';
import { FieldLabel } from '@/components/Form/FormLabel';
import { UnderlineField } from '@/components/Form/UnderlineField';
import { useLanguage } from '@/hooks';

export function Inquiry() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';
  const Arrow = isFa ? ArrowLeft : ArrowRight;

  return (
    <Grid>
      <Column size={{ xs: 12, md: 5 }}>
        <Box
          component="img"
          src="/Inquiry.png"
          alt={t('home.inquiry.title')}
          loading="lazy"
          sx={{
            display: 'block',
            width: '100%',
            maxHeight: 1040,
            objectFit: 'cover',
          }}
        />
      </Column>

      <Column size={{ xs: 12, md: 7 }}>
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

          <Box>
            <FieldLabel>{t('contactBody.formLabel')}</FieldLabel>
            <Divider sx={{ mt: 0.5, mb: { xs: 3.5, md: 4.5 } }} />

            <Box component="form" noValidate onSubmit={(e) => e.preventDefault()}>
              <Stack spacing={{ xs: 3.5, md: 4 }}>
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3.5}>
                  <Box sx={{ flex: 1 }}>
                    <UnderlineField
                      id="home-name"
                      label={t('contactBody.fields.name')}
                      placeholder={t('contactBody.placeholders.name')}
                    />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <UnderlineField
                      id="home-email"
                      label={t('contactBody.fields.email')}
                      placeholder={t('contactBody.placeholders.email')}
                    />
                  </Box>
                </Stack>

                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3.5}>
                  <Box sx={{ flex: 1 }}>
                    <UnderlineField
                      id="home-date"
                      label={t('contactBody.fields.date')}
                      placeholder={t('contactBody.placeholders.date')}
                    />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <UnderlineField
                      id="home-location"
                      label={t('contactBody.fields.location')}
                      placeholder={t('contactBody.placeholders.location')}
                    />
                  </Box>
                </Stack>

                <UnderlineField
                  id="home-occasion"
                  label={t('contactBody.fields.occasion')}
                  placeholder={t('contactBody.placeholders.occasion')}
                />

                <UnderlineField
                  id="home-story"
                  label={t('contactBody.fields.story')}
                  placeholder={t('contactBody.placeholders.story')}
                  multiline
                />

                <Stack
                  direction="row"
                  useFlexGap
                  spacing={{ xs: 2, md: 3 }}
                  sx={{ alignItems: 'center', flexWrap: 'wrap', pt: { xs: 1, md: 2 } }}
                >
                  <Button
                    type="submit"
                    disabled
                    endIcon={<Arrow size={15} strokeWidth={1.5} aria-hidden />}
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
                        opacity: 0.45,
                      },
                    }}
                  >
                    {t('contactBody.submit')}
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
          </Box>
        </Stack>
      </Column>
    </Grid>
  );
}

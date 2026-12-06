import { Column } from '@/components/common/Column';
import { Grid } from '@/components/common/Grid';
import { useTranslation } from 'react-i18next';
import { Box, Button, Divider, Stack, Typography } from '@mui/material';
import { FieldLabel } from '@/components/Form/FormLabel';
import { UnderlineField } from '@/components/Form/UnderlineField';
import { useLanguage } from '@/hooks';
import { ArrowLeft, ArrowRight } from 'lucide-react';

export function Inquiry({ isDesktop }: { isDesktop: boolean }) {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';
  return (
    <Grid>
      <Column xs={12} sm={8}>
        <Box
          component="img"
          src="/Inquiry.png"
          alt={t('home.inquiry.title')}
          fetchPriority="low"
          sx={{
            width: '100%',
            maxHeight: '1040px',
            objectFit: 'cover',
          }}
        />
      </Column>
      <Column xs={12} sm={4}>
        <Stack
          spacing={4}
          direction="column"
          sx={{ px: isDesktop ? 8 : 4, pt: isDesktop ? 12 : 8 }}
        >
          <Stack spacing={2} direction="row" sx={{ alignItems: 'center' }}>
            <Typography variant="caption" color="secondary">
              {t('home.inquiry.num')}
            </Typography>
            <Typography variant="caption" color="primary">
              {t('home.inquiry.label')}
            </Typography>
          </Stack>
          <Typography variant="h3" sx={{ fontStyle: 'italic', maxWidth: '400px' }}>
            {t('home.inquiry.title')}
          </Typography>
          <Typography variant="caption" sx={{ maxWidth: '400px' }}>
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
                      id="name"
                      label={t('contactBody.fields.name')}
                      placeholder={t('contactBody.placeholders.name')}
                    />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <UnderlineField
                      id="email"
                      label={t('contactBody.fields.email')}
                      placeholder={t('contactBody.placeholders.email')}
                    />
                  </Box>
                </Stack>

                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3.5}>
                  <Box sx={{ flex: 1 }}>
                    <UnderlineField
                      id="date"
                      label={t('contactBody.fields.date')}
                      placeholder={t('contactBody.placeholders.date')}
                    />
                  </Box>
                  <Box sx={{ flex: 1 }}>
                    <UnderlineField
                      id="location"
                      label={t('contactBody.fields.location')}
                      placeholder={t('contactBody.placeholders.location')}
                    />
                  </Box>
                </Stack>

                <UnderlineField
                  id="occasion"
                  label={t('contactBody.fields.occasion')}
                  placeholder={t('contactBody.placeholders.occasion')}
                />

                <UnderlineField
                  id="story"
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
                    size="small"
                    disabled
                    endIcon={
                      isFa ? (
                        <ArrowLeft size={15} strokeWidth={1.5} aria-hidden />
                      ) : (
                        <ArrowRight size={15} strokeWidth={1.5} aria-hidden />
                      )
                    }
                    sx={{
                      borderRadius: 2,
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

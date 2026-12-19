import { Box, Button, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { brandColors } from '@/app/theme/tokens';
import { Container, PageWrapper } from '@/components/common';
import { ROUTES } from '@/constants/routes';
import { useLanguage } from '@/hooks';

export function NotFoundPage() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';

  return (
    <PageWrapper
      title={t('seo.notFound.title')}
      description={t('seo.notFound.description')}
      path="/"
      noIndex
      ariaLabel={t('scaffold.notFound')}
    >
      <Box
        component="section"
        data-masthead=""
        sx={{
          minHeight: { xs: '78svh', md: '72svh' },
          display: 'flex',
          alignItems: 'flex-end',
          bgcolor: brandColors.oliveDeep,
          color: brandColors.ivory,
        }}
      >
        <Container sx={{ pb: { xs: 6, md: 8 }, pt: { xs: 14, md: 16 } }}>
          <Stack spacing={2.5} sx={{ maxWidth: 640 }}>
            <Typography sx={{ m: 0, fontSize: '0.8125rem', letterSpacing: isFa ? 0 : '0.14em', color: 'rgba(246,242,234,0.72)' }}>
              404
            </Typography>
            <Typography
              component="h1"
              sx={{
                m: 0,
                fontFamily: (theme) => theme.typography.h1.fontFamily,
                fontWeight: isFa ? 500 : 400,
                fontSize: { xs: '2.25rem', md: '3.5rem' },
                lineHeight: 1.15,
                color: brandColors.ivory,
              }}
            >
              {t('scaffold.notFound')}
            </Typography>
            <Typography sx={{ m: 0, maxWidth: 460, lineHeight: isFa ? 1.9 : 1.7, color: 'rgba(246,242,234,0.86)' }}>
              {t('scaffold.notFoundHint')}
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ pt: 1 }}>
              <Button
                component={RouterLink}
                to={ROUTES.home}
                variant="contained"
                sx={{
                  minHeight: 52,
                  px: 3,
                  bgcolor: brandColors.ivory,
                  color: brandColors.oliveDeep,
                  alignSelf: 'flex-start',
                  '&:hover': { bgcolor: brandColors.ivoryWarm },
                }}
              >
                {t('scaffold.backHome')}
              </Button>
              <Button
                component={RouterLink}
                to={ROUTES.portfolio}
                variant="outlined"
                sx={{
                  minHeight: 52,
                  px: 3,
                  borderColor: 'rgba(246,242,234,0.45)',
                  color: brandColors.ivory,
                  alignSelf: 'flex-start',
                  '&:hover': { borderColor: brandColors.ivory, bgcolor: 'rgba(246,242,234,0.08)' },
                }}
              >
                {t('actions.viewWork')}
              </Button>
            </Stack>
          </Stack>
        </Container>
      </Box>
    </PageWrapper>
  );
}

import { Box, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Container, Divider } from '@/components/common';
import { useLanguage } from '@/hooks';

const NOTE_KEYS = ['reply', 'calendar', 'where'] as const;

/**
 * Pencil "Before You Write" — three notes under the contact form.
 */
export function BeforeYouWrite() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';

  return (
    <Box
      component="section"
      aria-labelledby="before-you-write-label"
      sx={{ bgcolor: 'background.default', pb: { xs: 8, md: 10 } }}
    >
      <Container>
        <Typography
          id="before-you-write-label"
          component="p"
          sx={{
            m: 0,
            mb: 2.5,
            fontFamily: 'inherit',
            fontSize: '0.5625rem',
            letterSpacing: isFa ? 0 : '0.175em',
            textTransform: isFa ? 'none' : 'uppercase',
            color: 'text.secondary',
          }}
        >
          {t('beforeYouWrite.label')}
        </Typography>

        <Divider sx={{ mb: { xs: 4, md: 5 } }} />

        <Stack direction={{ xs: 'column', md: 'row' }} spacing={{ xs: 4, md: 5 }}>
          {NOTE_KEYS.map((key) => (
            <Box key={key} sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                component="h3"
                sx={{
                  m: 0,
                  mb: 1.75,
                  fontFamily: (theme) => theme.typography.h1.fontFamily,
                  fontWeight: isFa ? 400 : 300,
                  fontSize: { xs: '1.375rem', md: '1.625rem' },
                  letterSpacing: isFa ? 0 : '-0.01em',
                  color: 'text.primary',
                }}
              >
                {t(`beforeYouWrite.notes.${key}.title`)}
              </Typography>
              <Typography
                sx={{
                  m: 0,
                  maxWidth: 360,
                  fontFamily: 'inherit',
                  fontSize: { xs: '0.75rem', md: '0.78125rem' },
                  lineHeight: 1.85,
                  color: 'text.secondary',
                }}
              >
                {t(`beforeYouWrite.notes.${key}.body`)}
              </Typography>
            </Box>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}

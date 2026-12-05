import { Box, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { brandColors } from '@/app/theme/tokens';
import { Container, Divider } from '@/components/common';
import { useLanguage } from '@/hooks';

const CONVICTIONS = ['01', '02', '03'] as const;

/** Pencil Philosophy — deep olive band (stays olive in dark mode). */
export function Philosophy() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';

  return (
    <Box
      component="section"
      aria-labelledby="about-philosophy-title"
      sx={{
        // Always deep brand olive — inverted primary in dark mode looks washed out.
        bgcolor: brandColors.olive,
        pt: { xs: 6.5, md: 11.5 },
        pb: { xs: 7, md: 10 },
      }}
    >
      <Container>
        <Typography
          component="p"
          sx={{
            m: 0,
            mb: { xs: 1.5, md: 2 },
            fontFamily: 'inherit',
            fontSize: { xs: isFa ? '0.5625rem' : '0.5rem', md: isFa ? '0.625rem' : '0.5625rem' },
            letterSpacing: isFa ? 0 : { xs: '0.16em', md: '0.175em' },
            textTransform: isFa ? 'none' : 'uppercase',
            color: '#B3B9A2',
            lineHeight: 1.4,
          }}
        >
          {t('about.philosophy.label')}
        </Typography>

        <Typography
          id="about-philosophy-title"
          component="h2"
          sx={{
            m: 0,
            fontFamily: (theme) => theme.typography.h1.fontFamily,
            fontWeight: isFa ? 400 : 300,
            fontSize: {
              xs: isFa ? '1.875rem' : '1.875rem',
              md: isFa ? '3rem' : '3.25rem',
            },
            lineHeight: { xs: 1.25, md: isFa ? 1.5 : 1.15 },
            letterSpacing: isFa ? 0 : { xs: '-0.025em', md: '-0.04em' },
            color: brandColors.ivory,
          }}
        >
          {t('about.philosophy.title')}
        </Typography>

        <Divider tone="inverse" sx={{ my: { xs: 4, md: 5.5 } }} />

        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={{ xs: 5, md: 5 }}
        >
          {CONVICTIONS.map((key) => (
            <Box key={key} sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                component="p"
                sx={{
                  m: 0,
                  mb: { xs: 1, md: 1.5 },
                  fontFamily: 'inherit',
                  fontSize: { xs: isFa ? '0.5625rem' : '0.5rem', md: isFa ? '0.5625rem' : '0.5625rem' },
                  letterSpacing: isFa ? 0 : { xs: '0.14em', md: '0.16em' },
                  textTransform: isFa ? 'none' : 'uppercase',
                  color: 'secondary.main',
                  lineHeight: 1.4,
                }}
              >
                {t(`about.philosophy.convictions.${key}.index`)}
              </Typography>
              <Typography
                component="h3"
                sx={{
                  m: 0,
                  mb: { xs: 1.5, md: 2 },
                  fontFamily: (theme) => theme.typography.h1.fontFamily,
                  fontWeight: isFa ? 400 : 300,
                  fontSize: { xs: isFa ? '1.5rem' : '1.5rem', md: isFa ? '1.875rem' : '1.8125rem' },
                  lineHeight: { xs: 1.3, md: isFa ? 1.5 : 1.2 },
                  color: brandColors.ivory,
                }}
              >
                {t(`about.philosophy.convictions.${key}.title`)}
              </Typography>
              <Typography
                sx={{
                  m: 0,
                  maxWidth: 350,
                  fontFamily: 'inherit',
                  fontSize: {
                    xs: isFa ? '0.75rem' : '0.71875rem',
                    md: isFa ? '0.78125rem' : '0.8125rem',
                  },
                  lineHeight: { xs: isFa ? 2 : 1.9, md: isFa ? 2.05 : 1.9 },
                  color: 'rgba(246, 242, 234, 0.7)',
                }}
              >
                {t(`about.philosophy.convictions.${key}.body`)}
              </Typography>
            </Box>
          ))}
        </Stack>

        <Typography
          sx={{
            display: { xs: 'none', md: 'block' },
            m: 0,
            mt: 8,
            maxWidth: 900,
            fontFamily: (theme) => theme.typography.h1.fontFamily,
            fontStyle: isFa ? 'normal' : 'italic',
            fontWeight: 400,
            fontSize: isFa ? '1.375rem' : '1.375rem',
            lineHeight: isFa ? 1.7 : 1.4,
            color: 'rgba(246, 242, 234, 0.7)',
          }}
        >
          {t('about.philosophy.note')}
        </Typography>
      </Container>
    </Box>
  );
}

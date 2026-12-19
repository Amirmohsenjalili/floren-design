import { Box, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Container, Divider, ImageFrame } from '@/components/common';
import { useLanguage } from '@/hooks';

/** Pencil Story — studio narrative + atelier portrait (H3JQYN / CJfHR / kYrvH). */
export function Story() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';

  return (
    <Box
      component="section"
      aria-labelledby="about-story-label"
      sx={{
        bgcolor: 'background.default',
        pt: { xs: 6, md: 12 },
        pb: { xs: 7, md: 10 },
      }}
    >
      <Container>
        <Stack
          direction={{ xs: 'column', md: 'row' }}
          spacing={{ xs: 0, md: 8 }}
          sx={{ alignItems: 'flex-start' }}
        >
          <Box sx={{ flex: 1, minWidth: 0, width: '100%' }}>
            <Typography
              id="about-story-label"
              component="p"
              sx={{
                m: 0,
                mb: { xs: 1.75, md: 2.25 },
                fontFamily: 'inherit',
                fontSize: {
                  xs: isFa ? '0.5625rem' : '0.5rem',
                  md: isFa ? '0.625rem' : '0.5625rem',
                },
                letterSpacing: isFa ? 0 : { xs: '0.15em', md: '0.175em' },
                textTransform: isFa ? 'none' : 'uppercase',
                color: 'text.secondary',
                lineHeight: 1.4,
              }}
            >
              {t('about.story.label')}
            </Typography>

            <Typography
              component="h2"
              sx={{
                m: 0,
                maxWidth: { md: 850 },
                fontFamily: (theme) => theme.typography.h1.fontFamily,
                fontWeight: isFa ? 400 : 300,
                fontSize: {
                  xs: isFa ? '1.5rem' : '1.375rem',
                  md: isFa ? '2rem' : '2.375rem',
                },
                lineHeight: { xs: isFa ? 1.7 : 1.45, md: isFa ? 1.8 : 1.34 },
                letterSpacing: isFa ? 0 : { xs: '-0.0125em', md: '-0.025em' },
                color: 'text.primary',
              }}
            >
              {t('about.story.lead')}
            </Typography>

            <Divider sx={{ my: { xs: 3.5, md: 4.5 }, maxWidth: { md: 800 } }} />

            <Stack
              direction={{ xs: 'column', md: 'row' }}
              spacing={{ xs: 3, md: 5 }}
              sx={{ maxWidth: { md: 800 } }}
            >
              <Typography
                sx={{
                  m: 0,
                  flex: 1,
                  fontFamily: 'inherit',
                  fontSize: {
                    xs: isFa ? '0.78125rem' : '0.75rem',
                    md: isFa ? '0.78125rem' : '0.84375rem',
                  },
                  lineHeight: { xs: isFa ? 2 : 1.95, md: isFa ? 2.1 : 1.9 },
                  color: 'text.secondary',
                }}
              >
                {t('about.story.body1')}
              </Typography>
              <Typography
                sx={{
                  m: 0,
                  flex: 1,
                  fontFamily: 'inherit',
                  fontSize: {
                    xs: isFa ? '0.78125rem' : '0.75rem',
                    md: isFa ? '0.78125rem' : '0.84375rem',
                  },
                  lineHeight: { xs: isFa ? 2 : 1.95, md: isFa ? 2.1 : 1.9 },
                  color: 'text.secondary',
                }}
              >
                {t('about.story.body2')}
              </Typography>
            </Stack>

            {/* <Box sx={{ mt: { xs: 4.5, md: 6 } }}>
              <Typography
                sx={{
                  m: 0,
                  fontFamily: (theme) => theme.typography.h1.fontFamily,
                  fontStyle: isFa ? 'normal' : 'italic',
                  fontWeight: 400,
                  fontSize: { xs: '1.1875rem', md: '1.5rem' },
                  color: 'success.main',
                  lineHeight: 1.3,
                }}
              >
                {t('about.story.signature')}
              </Typography>
              <Typography
                sx={{
                  m: 0,
                  mt: 1,
                  fontFamily: 'inherit',
                  fontSize: {
                    xs: isFa ? '0.5625rem' : '0.4375rem',
                    md: isFa ? '0.5625rem' : '0.53125rem',
                  },
                  letterSpacing: isFa ? 0 : { xs: '0.14em', md: '0.16em' },
                  textTransform: isFa ? 'none' : 'uppercase',
                  color: 'text.secondary',
                  lineHeight: 1.4,
                }}
              >
                {t('about.story.role')}
              </Typography>
            </Box> */}
          </Box>

          <Box
            sx={{
              display: { xs: 'none', md: 'block' },
              width: 400,
              maxWidth: '32%',
              flexShrink: 0,
            }}
          >
            <ImageFrame
              src="/jaliliFamily.webp"
              alt={t('about.story.imageAlt')}
              ratio={500 / 540}
            />
            <Typography
              sx={{
                m: 0,
                mt: 2.5,
                fontFamily: 'inherit',
                fontSize: isFa ? '0.53125rem' : '0.53125rem',
                letterSpacing: isFa ? 0 : '0.15em',
                textTransform: isFa ? 'none' : 'uppercase',
                color: 'text.secondary',
                lineHeight: 1.4,
              }}
            >
              {t('about.story.caption')}
            </Typography>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}

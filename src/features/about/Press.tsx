import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Container, Divider } from '@/components/common';
import { useLanguage } from '@/hooks';

const OUTLETS = ['vogue', 'ad', 'harpers', 'elle'] as const;

/** Pencil Press — “As seen in” outlet row. */
export function Press() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';

  return (
    <Box
      component="section"
      aria-labelledby="about-press-label"
      sx={{
        bgcolor: 'background.default',
        pt: { xs: 5.5, md: 8 },
        pb: { xs: 5.5, md: 8.75 },
      }}
    >
      <Container>
        <Typography
          id="about-press-label"
          component="p"
          sx={{
            m: 0,
            mb: { xs: 2.5, md: 3.25 },
            fontFamily: 'inherit',
            fontSize: { xs: isFa ? '0.5625rem' : '0.5rem', md: isFa ? '0.625rem' : '0.5625rem' },
            letterSpacing: isFa ? 0 : { xs: '0.15em', md: '0.175em' },
            textTransform: isFa ? 'none' : 'uppercase',
            color: 'text.secondary',
            lineHeight: 1.4,
          }}
        >
          {t('about.press.label')}
        </Typography>

        <Divider sx={{ mb: { xs: 3.25, md: 5 } }} />

        <Box
          component="ul"
          sx={{
            m: 0,
            p: 0,
            listStyle: 'none',
            display: 'grid',
            gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, minmax(0, 1fr))' },
            columnGap: { xs: 2, md: 4 },
            rowGap: { xs: 2.5, md: 0 },
            pb: { xs: 0, md: 5 },
          }}
        >
          {OUTLETS.map((key) => (
            <Typography
              key={key}
              component="li"
              sx={{
                m: 0,
                fontFamily: (theme) => theme.typography.h1.fontFamily,
                fontWeight: 400,
                fontSize: { xs: '1.125rem', md: '1.625rem' },
                letterSpacing: '0.125em',
                lineHeight: 1.3,
                color: (theme) =>
                  theme.palette.mode === 'dark'
                    ? 'rgba(220, 224, 212, 0.52)'
                    : 'rgba(44, 51, 37, 0.6)',
                textTransform: 'uppercase',
              }}
            >
              {t(`about.press.outlets.${key}`)}
            </Typography>
          ))}
        </Box>

        <Divider sx={{ display: { xs: 'none', md: 'block' } }} />
      </Container>
    </Box>
  );
}

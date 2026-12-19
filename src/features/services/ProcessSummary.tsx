import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { brandColors } from '@/app/theme/tokens';
import { Container, Divider } from '@/components/common';
import { useLanguage } from '@/hooks';

const STEPS = ['I', 'II', 'III', 'IV'] as const;

/** Pencil Process Summary — four short steps under services (xyTLi / Q6Sk3). */
export function ProcessSummary() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';

  return (
    <Box
      component="section"
      aria-labelledby="services-process-title"
      sx={{
        bgcolor: brandColors.olive,
        pt: { xs: 6.5, md: 10 },
        pb: { xs: 7, md: 10 },
      }}
    >
      <Container>
        <Typography
          component="p"
          sx={{
            m: 0,
            mb: 1.25,
            fontFamily: 'inherit',
            fontSize: isFa ? '0.75rem' : '0.75rem',
            letterSpacing: isFa ? 0 : '0.14em',
            textTransform: isFa ? 'none' : 'uppercase',
            color: '#B3B9A2',
            lineHeight: 1.4,
          }}
        >
          {t('services.process.label')}
        </Typography>

        <Typography
          id="services-process-title"
          component="h2"
          sx={{
            m: 0,
            mb: { xs: 3, md: 4 },
            maxWidth: 560,
            fontFamily: (theme) => theme.typography.h1.fontFamily,
            fontWeight: isFa ? 400 : 300,
            fontSize: { xs: isFa ? '1.75rem' : '1.875rem', md: isFa ? '2.25rem' : '2.5rem' },
            lineHeight: 1.2,
            letterSpacing: isFa ? 0 : '-0.015em',
            color: brandColors.ivory,
          }}
        >
          {t('services.process.title')}
        </Typography>

        <Divider tone="inverse" sx={{ mb: { xs: 3.5, md: 4.5 } }} />

        <Box
          component="ol"
          sx={{
            m: 0,
            p: 0,
            listStyle: 'none',
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, minmax(0, 1fr))' },
            columnGap: { sm: 4, md: 0 },
            rowGap: { xs: 3.5, sm: 4 },
          }}
        >
          {STEPS.map((key, index) => (
            <Box
              key={key}
              component="li"
              sx={{
                px: { md: index === 0 ? 0 : 3.75 },
                borderInlineStart: {
                  md: index === 0 ? 'none' : '1px solid',
                },
                borderColor: { md: 'rgba(246, 242, 234, 0.16)' },
              }}
            >
              <Typography
                component="p"
                sx={{
                  m: 0,
                  mb: 1,
                  fontFamily: (theme) => theme.typography.h1.fontFamily,
                  fontSize: '1.0625rem',
                  lineHeight: 1.2,
                  color: 'rgba(246, 242, 234, 0.55)',
                }}
              >
                {t(`services.process.steps.${key}.numeral`)}
              </Typography>
              <Typography
                component="h3"
                sx={{
                  m: 0,
                  mb: 1,
                  fontFamily: (theme) => theme.typography.h1.fontFamily,
                  fontWeight: isFa ? 400 : 300,
                  fontSize: { xs: '1.25rem', md: '1.5625rem' },
                  lineHeight: 1.2,
                  color: brandColors.ivory,
                }}
              >
                {t(`services.process.steps.${key}.title`)}
              </Typography>
              <Typography
                sx={{
                  m: 0,
                  maxWidth: 270,
                  fontFamily: 'inherit',
                  fontSize: { xs: '0.9375rem', md: '1rem' },
                  lineHeight: isFa ? 1.9 : 1.7,
                  color: 'rgba(246, 242, 234, 0.74)',
                }}
              >
                {t(`services.process.steps.${key}.body`)}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
}

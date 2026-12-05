import { Box, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Container, Divider } from '@/components/common';
import { useLanguage } from '@/hooks';

const ITEMS = ['0', '1', '2', '3'] as const;

/** Pencil Milestones — year + event list (oPfNo / yilZL / FfaX9). */
export function Milestones() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';

  return (
    <Box
      component="section"
      aria-labelledby="about-milestones-label"
      sx={{
        bgcolor: 'background.default',
        pt: { xs: 6, md: 10 },
        pb: { xs: 6, md: 5 },
      }}
    >
      <Container>
        <Typography
          id="about-milestones-label"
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
          {t('about.milestones.label')}
        </Typography>

        <Divider sx={{ mb: { xs: 3, md: 4.5 } }} />

        <Stack component="ol" spacing={0} sx={{ m: 0, p: 0, listStyle: 'none' }}>
          {ITEMS.map((key) => (
            <Box
              key={key}
              component="li"
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: '260px minmax(0, 1fr)' },
                columnGap: { md: 4 },
                rowGap: { xs: 1.25, md: 0 },
                alignItems: { md: 'baseline' },
                pt: { xs: 2.5, md: 3 },
              }}
            >
              <Typography
                component="span"
                sx={{
                  m: 0,
                  fontFamily: (theme) => theme.typography.h1.fontFamily,
                  fontWeight: isFa ? 400 : 300,
                  fontSize: { xs: isFa ? '1.5rem' : '1.5rem', md: isFa ? '2rem' : '2.125rem' },
                  letterSpacing: isFa ? 0 : '0.025em',
                  lineHeight: { xs: 1.3, md: isFa ? 1.5 : 1.2 },
                  color: 'text.primary',
                }}
              >
                {t(`about.milestones.items.${key}.year`)}
              </Typography>

              <Box>
                <Typography
                  sx={{
                    m: 0,
                    pb: { xs: 2.5, md: 3 },
                    fontFamily: 'inherit',
                    fontSize: {
                      xs: isFa ? '0.75rem' : '0.6875rem',
                      md: isFa ? '0.78125rem' : '0.875rem',
                    },
                    lineHeight: { xs: isFa ? 2 : 1.8, md: isFa ? 2 : 1.8 },
                    color: 'text.secondary',
                  }}
                >
                  {t(`about.milestones.items.${key}.text`)}
                </Typography>
                <Divider />
              </Box>
            </Box>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}

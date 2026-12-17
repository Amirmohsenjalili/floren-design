import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Container, Divider, ImageFrame } from '@/components/common';
import { useLanguage } from '@/hooks';

const ITEMS = ['01', '02', '03', '04', '05', '06'] as const;
const INCLUDE_KEYS = ['0', '1', '2'] as const;

/** Pencil Service Blocks — alternating image/copy rows (VjJRL / I0yucK). */
export function ServiceBlocks() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';

  return (
    <Box
      component="section"
      aria-label={t('pageHeader.services.label')}
      sx={{
        bgcolor: 'background.default',
        pb: { xs: 4, md: 6 },
      }}
    >
      <Container>
        {ITEMS.map((id, index) => {
          const imageFirst = index % 2 === 0;

          return (
            <Box key={id}>
              <Divider />
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) minmax(0, 1fr)' },
                  columnGap: { md: 8 },
                  rowGap: { xs: 3, md: 0 },
                  alignItems: 'start',
                  py: { xs: 4, md: 5 },
                }}
              >
                <Box
                  sx={{
                    order: { xs: 1, md: imageFirst ? 1 : 2 },
                  }}
                >
                  <ImageFrame
                    src={`/service-blocks/${id}.webp`}
                    alt={t(`services.items.${id}.title`)}
                    ratio={540 / 380}
                  />
                </Box>

                <Box
                  sx={{
                    order: { xs: 2, md: imageFirst ? 2 : 1 },
                    pt: { md: 0.5 },
                  }}
                >
                  <Typography
                    component="p"
                    sx={{
                      m: 0,
                      mb: 1,
                      fontFamily: 'inherit',
                      fontSize: isFa ? '0.5625rem' : '0.5625rem',
                      letterSpacing: isFa ? 0 : '0.14em',
                      textTransform: isFa ? 'none' : 'uppercase',
                      color: 'secondary.main',
                      lineHeight: 1.4,
                    }}
                  >
                    {t(`services.items.${id}.index`)}
                  </Typography>

                  <Typography
                    component="h2"
                    sx={{
                      m: 0,
                      mb: { xs: 1.5, md: 2 },
                      fontFamily: (theme) => theme.typography.h1.fontFamily,
                      fontWeight: isFa ? 400 : 300,
                      fontSize: { xs: isFa ? '1.625rem' : '1.75rem', md: isFa ? '2.125rem' : '2.375rem' },
                      lineHeight: 1.2,
                      letterSpacing: isFa ? 0 : '-0.01em',
                      color: 'text.primary',
                    }}
                  >
                    {t(`services.items.${id}.title`)}
                  </Typography>

                  <Typography
                    sx={{
                      m: 0,
                      mb: { xs: 3, md: 4 },
                      maxWidth: 520,
                      fontFamily: 'inherit',
                      fontSize: { xs: isFa ? '0.8125rem' : '0.8125rem', md: isFa ? '0.84375rem' : '0.875rem' },
                      lineHeight: isFa ? 1.95 : 1.85,
                      color: 'text.secondary',
                    }}
                  >
                    {t(`services.items.${id}.body`)}
                  </Typography>

                  <Typography
                    component="p"
                    sx={{
                      m: 0,
                      mb: 1.25,
                      fontFamily: 'inherit',
                      fontSize: isFa ? '0.5625rem' : '0.53125rem',
                      letterSpacing: isFa ? 0 : '0.15em',
                      textTransform: isFa ? 'none' : 'uppercase',
                      color: 'text.secondary',
                      lineHeight: 1.4,
                    }}
                  >
                    {t('services.includesLabel')}
                  </Typography>

                  <Box
                    component="ul"
                    sx={{
                      m: 0,
                      p: 0,
                      listStyle: 'none',
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: { xs: 1.5, md: 2 },
                    }}
                  >
                    {INCLUDE_KEYS.map((key) => (
                      <Typography
                        key={key}
                        component="li"
                        sx={{
                          m: 0,
                          fontFamily: 'inherit',
                          fontSize: { xs: '0.75rem', md: '0.75rem' },
                          lineHeight: 1.4,
                          color: 'text.primary',
                        }}
                      >
                        {t(`services.items.${id}.includes.${key}`)}
                      </Typography>
                    ))}
                  </Box>
                </Box>
              </Box>
            </Box>
          );
        })}
        <Divider />
      </Container>
    </Box>
  );
}

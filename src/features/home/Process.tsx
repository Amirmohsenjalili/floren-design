import { Box, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Container, SmartImage } from '@/components/common';

const STEP_KEYS = ['01', '02', '03', '04'] as const;

export function Process() {
  const { t } = useTranslation();

  return (
    <Box component="section" aria-labelledby="home-process-heading" sx={{ bgcolor: 'secondary.lightBg' }}>
      <Container sx={{ py: { xs: 6, md: 10 } }}>
        <Stack spacing={6}>
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={{ xs: 2, md: 0 }}
            sx={{
              justifyContent: 'space-between',
              alignItems: { xs: 'flex-start', md: 'flex-end' },
            }}
          >
            <Box>
              <Stack direction="row" spacing={2}>
                <Typography variant="caption" color="secondary">
                  {t('home.process.num')}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {t('home.process.label')}
                </Typography>
              </Stack>
              <Typography
                id="home-process-heading"
                component="h2"
                variant="h2"
                color="text.primary"
                sx={{ fontStyle: 'italic', pt: 2, whiteSpace: 'pre-line' }}
              >
                {t('home.process.title')}
              </Typography>
            </Box>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ maxWidth: { xs: '100%', md: '30%' } }}
            >
              {t('home.process.description')}
            </Typography>
          </Stack>

          <Box
            component="ol"
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, minmax(0, 1fr))' },
              gap: 2,
              pt: 4,
              m: 0,
              p: 0,
              listStyle: 'none',
              borderTop: '1px solid',
              borderColor: 'divider',
            }}
          >
            {STEP_KEYS.map((key) => (
              <Stack key={key} component="li" spacing={2}>
                <Box
                  sx={{
                    overflow: 'hidden',
                    minWidth: 0,
                    aspectRatio: '3 / 2',
                    '& img': {
                      width: '100%',
                      height: '100%',
                      maxWidth: 'none',
                      transition: 'transform 560ms ease',
                    },
                    '&:hover img': { transform: 'scale(1.04)' },
                  }}
                >
                  <SmartImage
                    src={`/process-${key}.webp`}
                    alt={t(`home.process.items.${key}.title`)}
                    sizes="(max-width: 600px) 100vw, 25vw"
                    sx={{
                      display: 'block',
                      width: '100%',
                      height: '100%',
                    }}
                  />
                </Box>
                <Typography variant="body1" color="secondary">
                  {t(`home.process.items.${key}.index`)}
                </Typography>
                <Typography component="h3" variant="h4">
                  {t(`home.process.items.${key}.title`)}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {t(`home.process.items.${key}.description`)}
                </Typography>
              </Stack>
            ))}
          </Box>

          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={2}
            sx={{ justifyContent: 'space-between' }}
          >
            <Typography variant="body2" color="text.secondary">
              {t('home.process.summary')}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {t('home.process.finalSummary')}
            </Typography>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}

import { Box, Container, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Column } from '@/components/common/Column';
import { Grid } from '@/components/common/Grid';

const STEP_KEYS = ['01', '02', '03', '04'] as const;

export function Process() {
  const { t } = useTranslation();

  return (
    <Box sx={{ bgcolor: 'secondary.lightBg' }}>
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
                variant="h2"
                color="text.primary"
                sx={{ fontStyle: 'italic', pt: 2, whiteSpace: 'pre-line' }}
              >
                {t('home.process.title')}
              </Typography>
            </Box>
            <Typography
              variant="caption"
              color="text.secondary"
              sx={{ maxWidth: { xs: '100%', md: '30%' } }}
            >
              {t('home.process.description')}
            </Typography>
          </Stack>

          <Grid spacing={2} sx={{ pt: 4, borderTop: '1px solid', borderColor: 'divider' }}>
            {STEP_KEYS.map((key) => (
              <Column key={key} size={{ xs: 12, sm: 6, md: 3 }}>
                <Stack spacing={2}>
                  <Box
                    component="img"
                    src={`/process-${key}.png`}
                    alt={t(`home.process.items.${key}.title`)}
                    loading="lazy"
                    sx={{
                      display: 'block',
                      width: '100%',
                      aspectRatio: '300 / 210',
                      objectFit: 'cover',
                    }}
                  />
                  <Typography variant="body1" color="secondary">
                    {t(`home.process.items.${key}.index`)}
                  </Typography>
                  <Typography variant="h4">{t(`home.process.items.${key}.title`)}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {t(`home.process.items.${key}.description`)}
                  </Typography>
                </Stack>
              </Column>
            ))}
          </Grid>

          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={2}
            sx={{ justifyContent: 'space-between' }}
          >
            <Typography variant="caption" color="text.secondary">
              {t('home.process.summary')}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {t('home.process.finalSummery')}
            </Typography>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
}

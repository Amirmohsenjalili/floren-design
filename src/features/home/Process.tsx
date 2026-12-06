import { Column } from '@/components/common/Column';
import { Grid } from '@/components/common/Grid';
import { Box, Container, Stack, Typography, useTheme } from '@mui/material';
import { useTranslation } from 'react-i18next';

export function Process({ isDesktop }: { isDesktop: boolean }) {
  const { t } = useTranslation();
  const theme = useTheme();

  return (
    <Box sx={{ backgroundColor: theme.palette.secondary.lightBg }}>
      <Container sx={{ py: 10 }}>
        <Stack spacing={6}>
          <Stack
            direction={isDesktop ? 'row' : 'column'}
            spacing={isDesktop ? 0 : 2}
            sx={{
              justifyContent: 'space-between',
              alignItems: isDesktop ? 'flex-end' : 'flex-start',
            }}
          >
            <Box>
              <Stack spacing={2} direction="row">
                <Typography variant="caption" color="secondary">
                  {t('home.process.num')}
                </Typography>
                <Typography variant="caption" color="primary">
                  {t('home.process.label')}
                </Typography>
              </Stack>
              <Typography
                variant="h2"
                color={theme.palette.secondary.main}
                sx={{ fontStyle: 'italic', pt: 2 }}
              >
                {t('home.process.title')}
              </Typography>
            </Box>
            <Typography
              variant="caption"
              color="primary"
              sx={{ maxWidth: isDesktop ? '30%' : '100%' }}
            >
              {t('home.process.description')}
            </Typography>
          </Stack>
          <Grid spacing={2} sx={{ pt: 4, borderTop: `1px solid ${theme.palette.divider}` }}>
            <Column size={{ xs: 12, sm: 6, md: 3 }}>
              <Stack spacing={2}>
                <Box
                  component="img"
                  src="/process-01.png"
                  alt={t('home.process.title')}
                  fetchPriority="low"
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
                <Typography variant="body1" color="secondary">
                  {t('home.process.items.01.index')}
                </Typography>
                <Typography variant="h4">{t('home.process.items.01.title')}</Typography>
                <Typography variant="caption">{t('home.process.items.01.description')}</Typography>
              </Stack>
            </Column>
            <Column size={{ xs: 12, sm: 6, md: 3 }}>
              <Stack spacing={2}>
                <Box
                  component="img"
                  src="/process-02.png"
                  alt={t('home.process.title')}
                  fetchPriority="low"
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
                <Typography variant="body1" color="secondary">
                  {t('home.process.items.02.index')}
                </Typography>
                <Typography variant="h4">{t('home.process.items.02.title')}</Typography>
                <Typography variant="caption">{t('home.process.items.02.description')}</Typography>
              </Stack>
            </Column>
            <Column size={{ xs: 12, sm: 6, md: 3 }}>
              <Stack spacing={2}>
                <Box
                  component="img"
                  src="/process-03.png"
                  alt={t('home.process.title')}
                  fetchPriority="low"
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
                <Typography variant="body1" color="secondary">
                  {t('home.process.items.03.index')}
                </Typography>
                <Typography variant="h4">{t('home.process.items.03.title')}</Typography>
                <Typography variant="caption">{t('home.process.items.03.description')}</Typography>
              </Stack>
            </Column>
            <Column size={{ xs: 12, sm: 6, md: 3 }}>
              <Stack spacing={2}>
                <Box
                  component="img"
                  src="/process-04.png"
                  alt={t('home.process.title')}
                  fetchPriority="low"
                  sx={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
                <Typography variant="body1" color="secondary">
                  {t('home.process.items.04.index')}
                </Typography>
                <Typography variant="h4">{t('home.process.items.04.title')}</Typography>
                <Typography variant="caption">{t('home.process.items.04.description')}</Typography>
              </Stack>
            </Column>
          </Grid>
          <Grid spacing={2}>
            <Column size={{ xs: 12, sm: 8 }}>
              <Typography variant="caption">{t('home.process.summary')}</Typography>
            </Column>
            <Column size={{ xs: 12, sm: 4 }}>
              <Typography variant="caption">{t('home.process.finalSummery')}</Typography>
            </Column>
          </Grid>
        </Stack>
      </Container>
    </Box>
  );
}

import { Box, Container, IconButton, Stack, Typography } from '@mui/material';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Column } from '@/components/common/Column';
import { Grid } from '@/components/common/Grid';
import { useLanguage } from '@/hooks';

const SERVICE_KEYS = ['01', '02', '03', '04', '05'] as const;

export function Services() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';
  const Arrow = isFa ? ArrowUpLeft : ArrowUpRight;

  return (
    <Container sx={{ py: { xs: 6, md: 10 } }}>
      <Grid spacing={{ xs: 4, md: 6 }}>
        <Column size={{ xs: 12, md: 5 }}>
          <Stack spacing={2}>
            <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
              <Typography variant="caption" color="secondary">
                {t('home.services.num')}
              </Typography>
              <Typography variant="caption" color="text.disabled">
                {t('home.services.label')}
              </Typography>
            </Stack>
            <Typography variant="h3" sx={{ whiteSpace: 'pre-line', fontStyle: 'italic' }}>
              {t('home.services.title')}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {t('home.services.description')}
            </Typography>
          </Stack>

          <Box
            component="img"
            src="/services.png"
            alt={t('home.services.imgDec')}
            loading="lazy"
            sx={{
              mt: { xs: 4, md: 10 },
              display: 'block',
              width: '100%',
              minHeight: { md: 530 },
              objectFit: 'cover',
            }}
          />
          <Typography variant="caption" color="text.disabled" sx={{ mt: 1.5, display: 'block' }}>
            {t('home.services.imgDec')}
          </Typography>
        </Column>

        <Column size={{ xs: 12, md: 7 }}>
          <Stack spacing={{ xs: 2, md: 0 }} sx={{ px: { xs: 0, md: 4 }, py: { xs: 2, md: 4 } }}>
            {SERVICE_KEYS.map((key) => (
              <Stack
                key={key}
                spacing={2}
                sx={{
                  pt: { xs: 2, md: 4 },
                  borderTop: '1px solid',
                  borderColor: 'divider',
                }}
              >
                <Stack
                  direction="row"
                  spacing={2}
                  sx={{ justifyContent: 'space-between', alignItems: 'center' }}
                >
                  <Typography variant="caption" color="secondary">
                    {t(`home.services.items.${key}.num`)}
                  </Typography>
                  <Typography variant="h4" color="text.primary" sx={{ flex: 1 }}>
                    {t(`home.services.items.${key}.title`)}
                  </Typography>
                  <IconButton
                    aria-hidden
                    tabIndex={-1}
                    disableRipple
                    sx={{ color: 'text.primary' }}
                  >
                    <Arrow size={16} strokeWidth={1.5} />
                  </IconButton>
                </Stack>
                <Typography variant="caption" color="text.secondary" sx={{ px: { md: 4 } }}>
                  {t(`home.services.items.${key}.description`)}
                </Typography>
              </Stack>
            ))}
          </Stack>
        </Column>
      </Grid>
    </Container>
  );
}

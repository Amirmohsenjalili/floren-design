import { Box, Stack, Typography } from '@mui/material';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link as RouterLink } from 'react-router-dom';
import { Container } from '@/components/common';
import { ROUTES } from '@/constants/routes';
import { useLanguage } from '@/hooks';

const SERVICE_KEYS = ['01', '02', '03', '04', '05'] as const;

export function Services() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';
  const Arrow = isFa ? ArrowUpLeft : ArrowUpRight;

  return (
    <Container sx={{ py: { xs: 6, md: 10 } }}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '5fr 7fr' },
          gap: { xs: 4, md: 6 },
        }}
      >
        <Box>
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
            src="/services.webp"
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
        </Box>

        <Stack spacing={{ xs: 2, md: 0 }} sx={{ px: { xs: 0, md: 4 }, py: { xs: 2, md: 4 } }}>
          {SERVICE_KEYS.map((key) => (
            <Box
              key={key}
              component={RouterLink}
              to={ROUTES.services}
              sx={{
                display: 'block',
                pt: { xs: 2, md: 4 },
                borderTop: '1px solid',
                borderColor: 'divider',
                textDecoration: 'none',
                color: 'inherit',
                transition: (theme) =>
                  theme.transitions.create('opacity', {
                    duration: theme.transitions.duration.short,
                  }),
                '&:hover': { opacity: 0.82 },
                '&:focus-visible': {
                  outline: '1px solid',
                  outlineColor: 'primary.main',
                  outlineOffset: 4,
                },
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
                <Box sx={{ display: 'inline-flex', color: 'text.primary' }} aria-hidden>
                  <Arrow size={16} strokeWidth={1.5} />
                </Box>
              </Stack>
              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', px: { md: 4 }, mt: 2 }}>
                {t(`home.services.items.${key}.description`)}
              </Typography>
            </Box>
          ))}
        </Stack>
      </Box>
    </Container>
  );
}

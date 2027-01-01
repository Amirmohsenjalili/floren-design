import { Box, Stack, Typography } from '@mui/material';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link as RouterLink } from 'react-router-dom';
import { Container, SmartImage } from '@/components/common';
import { ROUTES } from '@/constants/routes';
import { useLanguage } from '@/hooks';

const SERVICE_KEYS = ['01', '02', '03', '04', '05', '06'] as const;

export function Services() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';
  const Arrow = isFa ? ArrowUpLeft : ArrowUpRight;

  return (
    <Box component="section" aria-labelledby="home-services-heading">
    <Container sx={{ py: { xs: 6, md: 10 } }}>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 0.9fr) minmax(0, 1.1fr)' },
          gap: { xs: 4, md: 7 },
          alignItems: 'start',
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
            <Typography
              id="home-services-heading"
              component="h2"
              variant="h3"
              sx={{ whiteSpace: 'pre-line', fontStyle: isFa ? 'normal' : 'italic' }}
            >
              {t('home.services.title')}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {t('home.services.description')}
            </Typography>
          </Stack>

          <Box
            sx={{
              mt: { xs: 4, md: 8 },
              overflow: 'hidden',
              minWidth: 0,
              width: '100%',
              maxWidth: { md: 480 },
              aspectRatio: '4 / 5',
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
              src="/services.webp"
              alt={t('home.services.imgDec')}
              sizes="(max-width: 900px) 100vw, 40vw"
              sx={{
                display: 'block',
                width: '100%',
                height: '100%',
              }}
            />
          </Box>
          <Typography variant="caption" color="text.disabled" sx={{ mt: 1.5, display: 'block' }}>
            {t('home.services.imgDec')}
          </Typography>
        </Box>

        <Stack spacing={{ xs: 2, md: 0 }} sx={{ px: { xs: 0, md: 4 }, py: { xs: 2, md: 4 } }}>
          {SERVICE_KEYS.map((key) => (
            <Box
              key={key}
              component={RouterLink}
              to={`${ROUTES.services}#service-${key}`}
              sx={{
                display: 'block',
                pt: { xs: 2, md: 4 },
                borderTop: '1px solid',
                borderColor: 'divider',
                textDecoration: 'none',
                color: 'inherit',
                transition: (theme) =>
                  theme.transitions.create(['opacity', 'padding'], {
                    duration: theme.transitions.duration.short,
                  }),
                '&:hover': { opacity: 1, paddingInlineStart: { md: 1 } },
                '&:hover .service-arrow': {
                  transform: isFa ? 'translateX(-4px)' : 'translateX(4px)',
                },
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
                <Typography component="h3" variant="h4" color="text.primary" sx={{ flex: 1 }}>
                  {t(`home.services.items.${key}.title`)}
                </Typography>
                <Box
                  className="service-arrow"
                  sx={{
                    display: 'inline-flex',
                    color: 'text.primary',
                    transition: 'transform 220ms ease',
                  }}
                  aria-hidden
                >
                  <Arrow size={16} strokeWidth={1.5} />
                </Box>
              </Stack>
              <Typography variant="body2" color="text.secondary" sx={{ display: 'block', px: { md: 4 }, mt: 2 }}>
                {t(`home.services.items.${key}.description`)}
              </Typography>
            </Box>
          ))}
        </Stack>
      </Box>
    </Container>
    </Box>
  );
}

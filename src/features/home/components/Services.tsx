import { Box, Typography } from '@mui/material';
import { ArrowUpRight } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Container } from '@/components/common';
import { ROUTES } from '@/constants/routes';
import { useLanguage } from '@/hooks';
import { homeMedia, homeServices } from '../data/homeMedia';
import { SectionLabel } from './SectionLabel';

export function Services() {
  const { t } = useTranslation('home');
  const { language } = useLanguage();
  const isFa = language === 'fa';

  return (
    <Box component="section" sx={{ bgcolor: 'background.default', py: { xs: 8, md: 13 } }}>
      <Container>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 0.75fr) minmax(0, 1.25fr)' },
            gap: { xs: 5, md: 6 },
            alignItems: 'start',
          }}
        >
          <Box>
            <Box sx={{ mb: 3 }}>
              <SectionLabel number={t('services.number')} label={t('services.label')} />
            </Box>
            <Typography
              component="h2"
              sx={{
                m: 0,
                mb: 2.5,
                fontFamily: isFa
                  ? '"Amiri", "Vazirmatn", serif'
                  : '"Cormorant Garamond", "Times New Roman", serif',
                fontWeight: 300,
                fontSize: { xs: '2.5rem', md: '3.5rem' },
                lineHeight: 1.05,
                color: 'text.primary',
              }}
            >
              <Box component="span" sx={{ display: 'block' }}>
                {t('services.title1')}
              </Box>
              <Box component="span" sx={{ display: 'block' }}>
                {t('services.title2')}
              </Box>
            </Typography>
            <Typography
              sx={{
                m: 0,
                mb: 4,
                maxWidth: 380,
                fontFamily: (theme) => theme.typography.fontFamily,
                fontSize: '0.875rem',
                lineHeight: 1.65,
                color: 'text.secondary',
              }}
            >
              {t('services.intro')}
            </Typography>

            <Box sx={{ display: { xs: 'none', md: 'block' } }}>
              <Box
                component="img"
                src={homeMedia.services}
                alt={t('services.imageAlt')}
                loading="lazy"
                sx={{
                  width: '100%',
                  maxWidth: 420,
                  aspectRatio: '420 / 530',
                  objectFit: 'cover',
                  display: 'block',
                  mb: 1.5,
                }}
              />
              <Typography
                sx={{
                  m: 0,
                  fontFamily: (theme) => theme.typography.fontFamily,
                  fontSize: '0.53125rem',
                  letterSpacing: isFa ? 0 : '0.12em',
                  textTransform: isFa ? 'none' : 'uppercase',
                  color: 'text.secondary',
                }}
              >
                {t('services.caption')}
              </Typography>
            </Box>
          </Box>

          <Box>
            {homeServices.map((service, index) => (
              <Box
                key={service.key}
                component={RouterLink}
                to={ROUTES.services}
                sx={{
                  display: 'grid',
                  gridTemplateColumns: 'auto 1fr auto',
                  gap: { xs: 1.5, md: 2.5 },
                  alignItems: 'start',
                  py: { xs: 2.75, md: 3.5 },
                  textDecoration: 'none',
                  color: 'inherit',
                  borderBlockStart: index === 0 ? '1px solid' : 'none',
                  borderBlockEnd: '1px solid',
                  borderColor: 'divider',
                  transition: (theme) =>
                    theme.transitions.create(['opacity'], {
                      duration: theme.transitions.duration.short,
                    }),
                  '&:hover': { opacity: 0.75 },
                  '&:focus-visible': {
                    outline: '1px solid',
                    outlineColor: 'primary.main',
                    outlineOffset: 4,
                  },
                }}
              >
                <Typography
                  sx={{
                    m: 0,
                    pt: 0.75,
                    fontFamily: (theme) => theme.typography.fontFamily,
                    fontSize: '0.5625rem',
                    color: 'secondary.main',
                    letterSpacing: isFa ? 0 : '0.08em',
                  }}
                >
                  {service.id}
                </Typography>
                <Box>
                  <Typography
                    component="h3"
                    sx={{
                      m: 0,
                      mb: 1,
                      fontFamily: isFa
                        ? '"Amiri", "Vazirmatn", serif'
                        : '"Cormorant Garamond", "Times New Roman", serif',
                      fontWeight: 400,
                      fontSize: { xs: '1.375rem', md: '2.125rem' },
                      lineHeight: 1.2,
                      color: 'text.primary',
                    }}
                  >
                    {t(`services.items.${service.key}.title`)}
                  </Typography>
                  <Typography
                    sx={{
                      m: 0,
                      maxWidth: 600,
                      fontFamily: (theme) => theme.typography.fontFamily,
                      fontSize: { xs: '0.8125rem', md: '0.84375rem' },
                      lineHeight: 1.6,
                      color: 'text.secondary',
                    }}
                  >
                    {t(`services.items.${service.key}.description`)}
                  </Typography>
                </Box>
                <Box sx={{ pt: 1, color: 'text.secondary', display: { xs: 'none', sm: 'block' } }}>
                  <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden />
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

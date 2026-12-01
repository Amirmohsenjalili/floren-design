import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Container } from '@/components/common';
import { ROUTES } from '@/constants/routes';
import { useLanguage } from '@/hooks';
import { homeMedia } from '../data/homeMedia';
import { ArrowLink } from './ArrowLink';

export function Hero() {
  const { t, i18n } = useTranslation('home');
  const { language } = useLanguage();
  const isFa = language === 'fa';
  const headline3 = i18n.exists('hero.headline3', {
    lng: language,
    ns: 'home',
    fallbackLng: false,
  })
    ? t('hero.headline3')
    : '';

  return (
    <Box
      component="section"
      aria-label={t('hero.headline1')}
      sx={{
        position: 'relative',
        bgcolor: 'background.default',
        overflow: 'hidden',
      }}
    >
      {/* Mobile image */}
      <Box
        sx={{
          display: { xs: 'block', md: 'none' },
          position: 'relative',
          width: '100%',
          aspectRatio: '390 / 470',
          overflow: 'hidden',
        }}
      >
        <Box
          component="img"
          src={homeMedia.hero.main}
          alt={t('hero.imageAlt')}
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            insetInline: 0,
            bottom: 0,
            height: '34%',
            background:
              'linear-gradient(180deg, rgba(30,36,25,0) 0%, rgba(30,36,25,0.66) 100%)',
          }}
        />
        <Typography
          sx={{
            position: 'absolute',
            insetInlineStart: 22,
            bottom: 22,
            m: 0,
            fontFamily: (theme) => theme.typography.fontFamily,
            fontSize: '0.46875rem',
            letterSpacing: isFa ? 0 : '0.08em',
            color: 'rgba(246, 242, 234, 0.9)',
          }}
        >
          {t('hero.captionIndex')} · {t('hero.captionTitle')}
        </Typography>
      </Box>

      <Container
        sx={{
          position: 'relative',
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) minmax(0, 1.05fr)' },
          minHeight: { md: 980 },
          pt: { xs: 4, md: 0 },
          pb: { xs: 5, md: 0 },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: { md: 'center' },
            py: { md: 10 },
            pe: { md: 4 },
            maxWidth: { md: 560 },
          }}
        >
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 1.875,
              mb: { xs: 2, md: 3.5 },
            }}
          >
            <Box
              aria-hidden
              sx={{
                display: { xs: 'none', md: 'block' },
                width: 38,
                height: 1,
                bgcolor: 'secondary.main',
              }}
            />
            <Typography
              sx={{
                m: 0,
                fontFamily: (theme) => theme.typography.fontFamily,
                fontSize: { xs: '0.53125rem', md: isFa ? '0.65625rem' : '0.625rem' },
                letterSpacing: isFa ? 0 : '0.12em',
                textTransform: isFa ? 'none' : 'uppercase',
                color: 'text.secondary',
              }}
            >
              {t('hero.eyebrow')}
            </Typography>
          </Box>

          <Box component="h1" sx={{ m: 0, mb: { xs: 2.5, md: 4 } }}>
            <Typography
              component="span"
              sx={{
                display: 'block',
                fontFamily: isFa
                  ? '"Amiri", "Vazirmatn", serif'
                  : '"Cormorant Garamond", "Times New Roman", serif',
                fontWeight: 300,
                fontSize: { xs: '2.875rem', md: isFa ? '6.25rem' : '7rem' },
                lineHeight: 0.95,
                letterSpacing: isFa ? 0 : '-0.02em',
                color: 'text.primary',
              }}
            >
              {t('hero.headline1')}
            </Typography>
            <Typography
              component="span"
              sx={{
                display: 'block',
                fontFamily: isFa
                  ? '"Amiri", "Vazirmatn", serif'
                  : '"Cormorant Garamond", "Times New Roman", serif',
                fontWeight: 300,
                fontSize: { xs: '2.875rem', md: isFa ? '6.25rem' : '7rem' },
                lineHeight: 0.95,
                letterSpacing: isFa ? 0 : '-0.02em',
                color: 'text.primary',
              }}
            >
              {t('hero.headline2')}
            </Typography>
            {headline3 ? (
              <Typography
                component="span"
                sx={{
                  display: 'block',
                  fontFamily: '"Cormorant Garamond", "Times New Roman", serif',
                  fontWeight: 300,
                  fontSize: { xs: '2.875rem', md: '7rem' },
                  lineHeight: 0.95,
                  letterSpacing: '-0.02em',
                  color: 'text.primary',
                }}
              >
                {headline3}
              </Typography>
            ) : null}
          </Box>

          <Typography
            sx={{
              m: 0,
              mb: { xs: 3.5, md: 5 },
              maxWidth: 388,
              fontFamily: (theme) => theme.typography.fontFamily,
              fontSize: { xs: '0.8125rem', md: isFa ? '0.875rem' : '0.9375rem' },
              lineHeight: 1.7,
              color: 'text.secondary',
            }}
          >
            {t('hero.paragraph')}
          </Typography>

          <ArrowLink to={ROUTES.portfolio} underline>
            {t('hero.cta')}
          </ArrowLink>

          <Box sx={{ display: { xs: 'none', md: 'block' }, mt: 'auto', pt: 8 }}>
            <Box sx={{ width: 300, maxWidth: '100%', height: 1, bgcolor: 'divider', mb: 2 }} />
            <Typography
              sx={{
                m: 0,
                mb: 1,
                fontFamily: (theme) => theme.typography.fontFamily,
                fontSize: '0.5625rem',
                letterSpacing: isFa ? 0 : '0.1em',
                textTransform: isFa ? 'none' : 'uppercase',
                color: 'text.secondary',
              }}
            >
              {t('hero.meta')}
            </Typography>
            <Typography
              sx={{
                m: 0,
                fontFamily: (theme) => theme.typography.fontFamily,
                fontSize: '0.5625rem',
                letterSpacing: isFa ? 0 : '0.1em',
                textTransform: isFa ? 'none' : 'uppercase',
                color: 'rgba(110, 118, 89, 0.65)',
              }}
            >
              {t('hero.season')}
            </Typography>
          </Box>
        </Box>

        {/* Desktop media column */}
        <Box
          sx={{
            display: { xs: 'none', md: 'block' },
            position: 'relative',
            minHeight: 980,
            marginInlineEnd: { lg: -10 },
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              insetBlock: 0,
              insetInlineEnd: 0,
              width: 'min(740px, 100%)',
              overflow: 'hidden',
            }}
          >
            <Box
              component="img"
              src={homeMedia.hero.main}
              alt={t('hero.imageAlt')}
              sx={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
            <Box
              aria-hidden
              sx={{
                position: 'absolute',
                insetInline: 0,
                bottom: 0,
                height: 300,
                background:
                  'linear-gradient(180deg, rgba(30,36,25,0) 0%, rgba(30,36,25,0.66) 100%)',
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                insetInlineEnd: 40,
                bottom: 56,
                textAlign: 'end',
                color: '#F6F2EA',
              }}
            >
              <Typography
                sx={{
                  m: 0,
                  mb: 1,
                  fontFamily: (theme) => theme.typography.fontFamily,
                  fontSize: '0.5625rem',
                  letterSpacing: isFa ? 0 : '0.1em',
                  color: 'rgba(246, 242, 234, 0.7)',
                }}
              >
                {t('hero.captionIndex')}
              </Typography>
              <Typography
                sx={{
                  m: 0,
                  fontFamily: isFa
                    ? '"Amiri", "Vazirmatn", serif'
                    : '"Cormorant Garamond", "Times New Roman", serif',
                  fontSize: isFa ? '1.375rem' : '1.3125rem',
                  lineHeight: 1.2,
                }}
              >
                {t('hero.captionTitle')}
              </Typography>
            </Box>
          </Box>

          <Box
            sx={{
              position: 'absolute',
              insetInlineStart: { md: -40, lg: -70 },
              bottom: 80,
              width: 252,
              height: 312,
              bgcolor: 'background.default',
              p: '9px',
              boxSizing: 'border-box',
            }}
          >
            <Box
              component="img"
              src={homeMedia.hero.detail}
              alt={t('hero.detailAlt')}
              loading="lazy"
              sx={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                display: 'block',
              }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

import { useEffect } from 'react';
import { Box, Typography } from '@mui/material';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link as RouterLink } from 'react-router-dom';
import { layout } from '@/app/theme/layout';
import { brandColors } from '@/app/theme/tokens';
import { Divider } from '@/components/common';
import { ROUTES } from '@/constants/routes';
import { useLanguage } from '@/hooks';
import { responsiveWebp } from '@/utils/images';

/** Pencil Home Hero — editorial split layout with inset detail frame (ZY0Cx / R3zuwR / nr0cR). */
export function Hero() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';
  const Arrow = isFa ? ArrowUpLeft : ArrowUpRight;

  const lines = t('home.hero.title')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
  const heroImg = responsiveWebp('/home-hero.webp');
  const detailImg = responsiveWebp('/home-hero-detail.webp');

  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = '/home-hero-1200.webp';
    link.setAttribute('imagesrcset', heroImg.srcSet);
    link.setAttribute('imagesizes', '(max-width: 900px) 100vw, 55vw');
    link.setAttribute('fetchpriority', 'high');
    document.head.appendChild(link);
    return () => {
      link.remove();
    };
  }, [heroImg.srcSet]);

  return (
    <Box
      component="section"
      aria-labelledby="home-hero-heading"
      sx={{
        bgcolor: 'background.default',
        overflow: 'hidden',
      }}
    >
      {/* Mobile hero media */}
      <Box
        sx={{
          display: { xs: 'block', md: 'none' },
          position: 'relative',
          width: '100%',
          aspectRatio: String(390 / 470),
          bgcolor: 'background.paper',
        }}
      >
        <Box
          component="img"
          src={heroImg.src}
          srcSet={heroImg.srcSet}
          sizes="100vw"
          alt={t('home.hero.imageAlt')}
          fetchPriority="high"
          decoding="async"
          sx={{
            display: 'block',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            insetInline: 0,
            bottom: 0,
            height: '34%',
            background: 'linear-gradient(180deg, rgba(30, 36, 25, 0) 0%, rgba(30, 36, 25, 0.68) 100%)',
          }}
        />
        <Typography
          sx={{
            position: 'absolute',
            insetInlineStart: `${layout.gutter.xs}px`,
            bottom: 22,
            m: 0,
            fontFamily: 'inherit',
            fontSize: isFa ? '0.5625rem' : '0.46875rem',
            letterSpacing: isFa ? 0 : '0.12em',
            textTransform: isFa ? 'none' : 'uppercase',
            color: 'rgba(246, 242, 234, 0.9)',
            lineHeight: 1.4,
          }}
        >
          {t('home.hero.captionIndex')} · {t('home.hero.captionTitle')}
        </Typography>
      </Box>

      {/* Main split frame */}
      <Box
        sx={{
          maxWidth: layout.pageMaxWidth,
          mx: 'auto',
          display: { xs: 'block', md: 'grid' },
          gridTemplateColumns: { md: 'minmax(0, 700fr) minmax(0, 740fr)' },
          minHeight: { md: 820, lg: 980 },
        }}
      >
        {/* Text column */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            paddingInlineStart: {
              xs: `${layout.gutter.xs}px`,
              sm: `${layout.gutter.sm}px`,
              md: `${layout.gutter.md}px`,
              lg: `${layout.gutter.lg}px`,
            },
            paddingInlineEnd: {
              xs: `${layout.gutter.xs}px`,
              sm: `${layout.gutter.sm}px`,
              md: 5,
              lg: 8,
            },
            pt: { xs: 5, md: 14, lg: '186px' },
            pb: { xs: 7, md: 5, lg: '38px' },
          }}
        >
          {/* Eyebrow */}
          <Box
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '15px',
              mb: { xs: 2, md: 3.5 },
            }}
          >
            <Box
              aria-hidden
              sx={{
                display: { xs: 'none', md: 'block' },
                width: 38,
                height: '1px',
                bgcolor: 'secondary.main',
                flexShrink: 0,
              }}
            />
            <Typography
              component="p"
              sx={{
                m: 0,
                fontFamily: 'inherit',
                fontSize: { xs: isFa ? '0.59375rem' : '0.53125rem', md: isFa ? '0.65625rem' : '0.625rem' },
                letterSpacing: isFa ? 0 : '0.15em',
                textTransform: isFa ? 'none' : 'uppercase',
                color: 'text.secondary',
                lineHeight: 1.4,
              }}
            >
              {t('home.hero.eyebrow')}
            </Typography>
          </Box>

          {/* Headline */}
          <Typography
            id="home-hero-heading"
            component="h1"
            sx={{
              m: 0,
              mb: { xs: 3, md: 5.5 },
              fontFamily: (theme) => theme.typography.h1.fontFamily,
              fontWeight: isFa ? 400 : 300,
              fontSize: {
                xs: '2.875rem',
                md: isFa ? 'clamp(4.25rem, 5.8vw, 6.25rem)' : 'clamp(4.5rem, 6.6vw, 7rem)',
              },
              lineHeight: isFa ? 1.12 : 0.94,
              letterSpacing: isFa ? 0 : '-0.02em',
              color: 'text.primary',
            }}
          >
            {lines.map((line, i) => (
              <Box
                key={`${line}-${i}`}
                component="span"
                sx={{
                  display: 'block',
                  fontStyle: !isFa && lines.length > 1 && i === lines.length - 1 ? 'italic' : 'normal',
                }}
              >
                {line}
              </Box>
            ))}
          </Typography>

          {/* Paragraph */}
          <Typography
            sx={{
              m: 0,
              mb: { xs: 4, md: 6 },
              maxWidth: 388,
              fontFamily: 'inherit',
              fontSize: { xs: '0.8125rem', md: isFa ? '0.875rem' : '0.9375rem' },
              lineHeight: isFa ? 1.95 : 1.75,
              color: 'text.secondary',
            }}
          >
            {t('home.hero.body')}
          </Typography>

          {/* CTA link */}
          <Box
            component={RouterLink}
            to={ROUTES.portfolio}
            sx={{
              display: 'inline-flex',
              flexDirection: 'column',
              gap: '11px',
              width: { xs: 196, md: 246 },
              maxWidth: '100%',
              textDecoration: 'none',
              color: 'text.primary',
              transition: (theme) =>
                theme.transitions.create('color', {
                  duration: theme.transitions.duration.short,
                }),
              '&:hover': { color: 'secondary.main' },
              '&:focus-visible': {
                outline: '1px solid',
                outlineColor: 'primary.main',
                outlineOffset: 4,
              },
            }}
          >
            <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: '14px' }}>
              <Typography
                component="span"
                sx={{
                  fontFamily: 'inherit',
                  fontSize: { xs: isFa ? '0.6875rem' : '0.5625rem', md: isFa ? '0.71875rem' : '0.65625rem' },
                  letterSpacing: isFa ? 0 : '0.15em',
                  textTransform: isFa ? 'none' : 'uppercase',
                  lineHeight: 1.3,
                }}
              >
                {t('home.hero.cta')}
              </Typography>
              <Arrow size={15} strokeWidth={1.5} aria-hidden />
            </Box>
            <Divider sx={{ bgcolor: 'text.disabled' }} />
          </Box>

          {/* Bottom meta (desktop only per Pencil) */}
          <Box sx={{ display: { xs: 'none', md: 'block' }, mt: 'auto', pt: 6 }}>
            <Divider sx={{ maxWidth: 300, mb: 2.5 }} />
            <Typography
              component="p"
              sx={{
                m: 0,
                mb: 1,
                fontFamily: 'inherit',
                fontSize: isFa ? '0.59375rem' : '0.5625rem',
                letterSpacing: isFa ? 0 : '0.14em',
                textTransform: isFa ? 'none' : 'uppercase',
                color: 'text.secondary',
                lineHeight: 1.4,
              }}
            >
              {t('home.hero.meta')}
            </Typography>
            <Typography
              component="p"
              sx={{
                m: 0,
                fontFamily: 'inherit',
                fontSize: isFa ? '0.59375rem' : '0.5625rem',
                letterSpacing: isFa ? 0 : '0.14em',
                textTransform: isFa ? 'none' : 'uppercase',
                color: 'text.disabled',
                lineHeight: 1.4,
              }}
            >
              {t('home.hero.season')}
            </Typography>
          </Box>
        </Box>

        {/* Desktop media column */}
        <Box
          sx={{
            display: { xs: 'none', md: 'block' },
            position: 'relative',
          }}
        >
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              overflow: 'hidden',
              bgcolor: 'background.paper',
            }}
          >
            <Box
              component="img"
              src={heroImg.src}
              srcSet={heroImg.srcSet}
              sizes="(max-width: 900px) 100vw, 55vw"
              alt={t('home.hero.imageAlt')}
              fetchPriority="high"
              decoding="async"
              sx={{
                display: 'block',
                width: '100%',
                height: '100%',
                objectFit: 'cover',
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
                  'linear-gradient(180deg, rgba(30, 36, 25, 0) 0%, rgba(30, 36, 25, 0.68) 100%)',
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                insetInlineEnd: 40,
                bottom: 56,
                textAlign: 'end',
              }}
            >
              <Typography
                component="p"
                sx={{
                  m: 0,
                  mb: 1,
                  fontFamily: 'inherit',
                  fontSize: isFa ? '0.59375rem' : '0.5625rem',
                  letterSpacing: isFa ? 0 : '0.15em',
                  textTransform: isFa ? 'none' : 'uppercase',
                  color: 'rgba(246, 242, 234, 0.7)',
                  lineHeight: 1.4,
                }}
              >
                {t('home.hero.captionIndex')}
              </Typography>
              <Typography
                component="p"
                sx={{
                  m: 0,
                  fontFamily: (theme) => theme.typography.h1.fontFamily,
                  fontStyle: isFa ? 'normal' : 'italic',
                  fontWeight: 400,
                  fontSize: isFa ? '1.375rem' : '1.3125rem',
                  color: brandColors.ivory,
                  lineHeight: 1.2,
                }}
              >
                {t('home.hero.captionTitle')}
              </Typography>
            </Box>
          </Box>

          {/* Overlapping detail frame */}
          <Box
            sx={{
              position: 'absolute',
              insetInlineStart: { md: -56, lg: -134 },
              bottom: { md: 24, lg: 8 },
              width: { md: 196, lg: 252 },
              aspectRatio: String(252 / 312),
              p: '9px',
              bgcolor: 'background.default',
            }}
          >
            <Box
              component="img"
              src={detailImg.src}
              srcSet={detailImg.srcSet}
              sizes="252px"
              alt={t('home.hero.detailAlt')}
              loading="lazy"
              decoding="async"
              sx={{
                display: 'block',
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

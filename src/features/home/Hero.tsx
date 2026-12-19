import { useEffect } from 'react';
import { Box, Button, Typography } from '@mui/material';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link as RouterLink } from 'react-router-dom';
import { layout } from '@/app/theme/layout';
import { brandColors } from '@/app/theme/tokens';
import { SmartImage } from '@/components/common';
import { ROUTES } from '@/constants/routes';
import { useLanguage } from '@/hooks';

/** Full-bleed cinematic home hero — photo fills the first viewport. */
export function Hero() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';
  const Arrow = isFa ? ArrowUpLeft : ArrowUpRight;

  const lines = t('home.hero.title')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = '/home-hero-1200.webp';
    link.setAttribute(
      'imagesrcset',
      '/home-hero-800.webp 800w, /home-hero-1200.webp 1024w, /home-hero.webp 1024w',
    );
    link.setAttribute('imagesizes', '100vw');
    link.setAttribute('fetchpriority', 'high');
    document.head.appendChild(link);
    return () => {
      link.remove();
    };
  }, []);

  return (
    <Box
      component="section"
      aria-labelledby="home-hero-heading"
      sx={{
        position: 'relative',
        minHeight: { xs: '100svh', md: '100svh' },
        display: 'flex',
        alignItems: 'flex-end',
        overflow: 'hidden',
        bgcolor: brandColors.oliveDeep,
      }}
    >
      <SmartImage
        src="/home-hero.webp"
        alt={t('home.hero.imageAlt')}
        priority
        sizes="100vw"
        sx={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectPosition: 'center',
        }}
      />

      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          inset: 0,
          background: [
            'linear-gradient(180deg, rgba(22, 26, 18, 0.58) 0%, rgba(22, 26, 18, 0.22) 28%, rgba(22, 26, 18, 0.28) 52%, rgba(22, 26, 18, 0.78) 100%)',
            'linear-gradient(90deg, rgba(22, 26, 18, 0.18) 0%, rgba(22, 26, 18, 0.04) 46%, rgba(22, 26, 18, 0.32) 100%)',
          ].join(', '),
        }}
      />

      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          maxWidth: layout.pageMaxWidth,
          mx: 'auto',
          px: {
            xs: `${layout.gutter.xs}px`,
            sm: `${layout.gutter.sm}px`,
            md: `${layout.gutter.md}px`,
            lg: `${layout.gutter.lg}px`,
          },
          pt: { xs: 14, md: 16 },
          pb: { xs: 11, md: 8 },
        }}
      >
        <Typography
          component="p"
          sx={{
            m: 0,
            mb: { xs: 1.5, md: 2 },
            fontFamily: 'inherit',
            fontSize: '0.8125rem',
            letterSpacing: isFa ? 0 : '0.14em',
            textTransform: isFa ? 'none' : 'uppercase',
            color: 'rgba(246, 242, 234, 0.9)',
            lineHeight: 1.4,
            textShadow: '0 1px 18px rgba(22, 26, 18, 0.45)',
          }}
        >
          {t('home.hero.eyebrow')}
        </Typography>

        <Typography
          id="home-hero-heading"
          component="h1"
          sx={{
            m: 0,
            mb: { xs: 2, md: 2.5 },
            maxWidth: 820,
            fontFamily: (theme) => theme.typography.h1.fontFamily,
            fontWeight: isFa ? 500 : 400,
            fontSize: {
              xs: isFa ? '2.25rem' : '2.5rem',
              md: isFa ? 'clamp(2.75rem, 4.4vw, 4.25rem)' : 'clamp(3rem, 4.8vw, 4.5rem)',
            },
            lineHeight: isFa ? 1.22 : 1.08,
            letterSpacing: isFa ? 0 : '-0.02em',
            color: brandColors.ivory,
            textShadow: '0 2px 28px rgba(22, 26, 18, 0.4)',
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

        <Typography
          sx={{
            m: 0,
            mb: { xs: 3.5, md: 4 },
            maxWidth: 520,
            fontFamily: 'inherit',
            fontSize: { xs: '1rem', md: '1.0625rem' },
            lineHeight: isFa ? 1.9 : 1.75,
            color: 'rgba(246, 242, 234, 0.92)',
            textShadow: '0 1px 16px rgba(22, 26, 18, 0.4)',
          }}
        >
          {t('home.hero.body')}
        </Typography>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 2.5 }}>
          <Button
            component={RouterLink}
            to={ROUTES.portfolio}
            variant="contained"
            endIcon={<Arrow size={16} strokeWidth={1.5} aria-hidden />}
            sx={{
              minHeight: 52,
              px: 3.25,
              bgcolor: brandColors.ivory,
              color: brandColors.oliveDeep,
              fontSize: '0.875rem',
              fontWeight: 500,
              letterSpacing: isFa ? 0 : '0.08em',
              textTransform: isFa ? 'none' : 'uppercase',
              '&:hover': {
                bgcolor: brandColors.ivoryWarm,
                transform: 'translateY(-2px)',
              },
            }}
          >
            {t('home.hero.cta')}
          </Button>

          <Typography
            sx={{
              m: 0,
              fontSize: '0.8125rem',
              letterSpacing: isFa ? 0 : '0.08em',
              color: 'rgba(246, 242, 234, 0.72)',
            }}
          >
            {t('home.hero.meta')}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

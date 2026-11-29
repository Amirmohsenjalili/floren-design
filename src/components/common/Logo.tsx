import { Box, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/constants/routes';
import { useLanguage } from '@/hooks';

interface LogoProps {
  size?: 'desktop' | 'mobile' | 'footer';
  showStudio?: boolean;
  invert?: boolean;
}

export function Logo({ size = 'desktop', showStudio = true, invert = false }: LogoProps) {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';

  const monogram =
    size === 'footer'
      ? { width: 168, height: 150 }
      : size === 'mobile'
        ? { width: 36, height: 32 }
        : { width: 52, height: 46 };

  const wordmarkSize =
    size === 'footer'
      ? { xs: '2rem', md: '7rem' }
      : size === 'mobile'
        ? isFa
          ? '1.375rem'
          : '1.0625rem'
        : isFa
          ? '1.8125rem'
          : '1.4375rem';

  const studioSize =
    size === 'mobile' ? (isFa ? '0.46875rem' : '0.40625rem') : isFa ? '0.5625rem' : '0.53125rem';

  const studioLabel =
    size === 'mobile' && isFa ? 'استودیو طراحی گل' : t('brand.studio');

  return (
    <Box
      component={RouterLink}
      to={ROUTES.home}
      aria-label={t('brand.name')}
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: size === 'mobile' ? 1.125 : 1.75,
        textDecoration: 'none',
        color: invert ? 'common.white' : 'text.primary',
      }}
    >
      <Box
        component="img"
        src="/logo-monogram.png"
        alt=""
        width={monogram.width}
        height={monogram.height}
        sx={{
          width: monogram.width,
          height: monogram.height,
          objectFit: 'cover',
          flexShrink: 0,
          ...(size === 'footer'
            ? {
                width: { xs: 76, md: 168 },
                height: { xs: 68, md: 150 },
              }
            : null),
        }}
      />
      <Stack
        spacing={size === 'mobile' ? 0.625 : isFa ? 1.125 : 0.875}
        sx={{ alignItems: 'flex-start' }}
      >
        <Typography
          component="span"
          sx={{
            fontFamily: (theme) =>
              isFa ? '"Amiri", "Vazirmatn", serif' : theme.typography.h1.fontFamily,
            fontWeight: 400,
            fontSize: wordmarkSize,
            lineHeight: 1.05,
            letterSpacing: isFa ? 0 : '0.04em',
            color: invert ? 'common.white' : 'text.primary',
            textTransform: isFa ? 'none' : 'uppercase',
          }}
        >
          {t('brand.wordmark')}
        </Typography>
        {showStudio ? (
          <Typography
            component="span"
            sx={{
              fontFamily: (theme) => theme.typography.fontFamily,
              fontWeight: 400,
              fontSize: studioSize,
              lineHeight: 1.3,
              letterSpacing: isFa ? 0 : '0.14em',
              color: invert ? 'rgba(246, 242, 234, 0.72)' : 'text.secondary',
              textTransform: isFa ? 'none' : 'uppercase',
              whiteSpace: 'nowrap',
            }}
          >
            {studioLabel}
          </Typography>
        ) : null}
      </Stack>
    </Box>
  );
}

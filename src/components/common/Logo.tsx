import { Box, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/constants/routes';
import { useLanguage } from '@/hooks';

interface LogoProps {
  size?: 'desktop' | 'mobile';
}

export function Logo({ size = 'desktop' }: LogoProps) {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';
  const isMobile = size === 'mobile';

  const monogram = isMobile ? { width: 36, height: 32 } : { width: 52, height: 46 };
  const wordmarkSize = isMobile
    ? isFa
      ? '1.375rem'
      : '1.0625rem'
    : isFa
      ? '1.8125rem'
      : '1.4375rem';
  const studioSize = isMobile
    ? isFa
      ? '0.46875rem'
      : '0.40625rem'
    : isFa
      ? '0.5625rem'
      : '0.53125rem';
  const studioLabel = isMobile && isFa ? 'استودیو طراحی گل' : t('brand.studio');

  return (
    <Box
      component={RouterLink}
      to={ROUTES.home}
      aria-label={t('brand.name')}
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: isMobile ? 1.125 : 1.75,
        textDecoration: 'none',
        color: 'text.primary',
      }}
    >
      <Box
        component="img"
        src="/logo-monogram.webp"
        alt=""
        width={monogram.width}
        height={monogram.height}
        sx={{
          width: monogram.width,
          height: monogram.height,
          objectFit: 'cover',
          flexShrink: 0,
        }}
      />
      <Stack spacing={isMobile ? 0.625 : isFa ? 1.125 : 0.875} sx={{ alignItems: 'flex-start' }}>
        <Typography
          component="span"
          sx={{
            fontFamily: (theme) =>
              isFa ? '"Amiri", "Vazirmatn", serif' : theme.typography.h1.fontFamily,
            fontWeight: 400,
            fontSize: wordmarkSize,
            lineHeight: 1.05,
            letterSpacing: isFa ? 0 : '0.04em',
            color: 'text.primary',
            textTransform: isFa ? 'none' : 'uppercase',
          }}
        >
          {t('brand.wordmark')}
        </Typography>
        <Typography
          component="span"
          sx={{
            fontFamily: (theme) => theme.typography.fontFamily,
            fontWeight: 400,
            fontSize: studioSize,
            lineHeight: 1.3,
            letterSpacing: isFa ? 0 : '0.14em',
            color: 'text.secondary',
            textTransform: isFa ? 'none' : 'uppercase',
            whiteSpace: 'nowrap',
          }}
        >
          {studioLabel}
        </Typography>
      </Stack>
    </Box>
  );
}

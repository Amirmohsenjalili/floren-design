import { Box, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { brandColors } from '@/app/theme/tokens';
import { ROUTES } from '@/constants/routes';
import { useLanguage } from '@/hooks';

const brandIvory = brandColors.ivory;

interface LogoProps {
  size?: 'desktop' | 'mobile';
  invert?: boolean;
}

export function Logo({ size = 'desktop', invert = false }: LogoProps) {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';
  const isMobile = size === 'mobile';

  const monogram = isMobile ? { width: 34, height: 30 } : { width: 44, height: 40 };
  const wordmarkSize = isMobile
    ? isFa
      ? '1.375rem'
      : '1.0625rem'
    : isFa
      ? '1.5rem'
      : '1.25rem';
  const studioSize = '0.75rem';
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
        color: invert ? brandIvory : 'text.primary',
      }}
    >
      <Box
        component="img"
        src="/logo-monogram-96.webp"
        srcSet="/logo-monogram-96.webp 96w, /logo-monogram.webp 384w"
        sizes={isMobile ? '34px' : '44px'}
        alt=""
        width={monogram.width}
        height={monogram.height}
        decoding="async"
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
            fontFamily: (theme) => theme.typography.h1.fontFamily,
            fontWeight: 400,
            fontSize: wordmarkSize,
            lineHeight: 1.05,
            letterSpacing: isFa ? 0 : '0.04em',
            color: invert ? brandIvory : 'text.primary',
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
            color: invert ? 'rgba(246, 242, 234, 0.72)' : 'text.secondary',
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

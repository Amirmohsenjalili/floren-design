import { Box, Typography } from '@mui/material';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ROUTES } from '@/constants/routes';
import { useLanguage } from '@/hooks';

interface InquireLinkProps {
  onNavigate?: () => void;
}

/** Pencil Inquire CTA — label + directional arrow. */
export function InquireLink({ onNavigate }: InquireLinkProps) {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';
  const Arrow = isFa ? ArrowUpLeft : ArrowUpRight;

  return (
    <Box
      component={RouterLink}
      to={ROUTES.contact}
      onClick={onNavigate}
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: isFa ? 1.25 : 1.125,
        textDecoration: 'none',
        color: 'text.primary',
        transition: (theme) =>
          theme.transitions.create(['opacity', 'color'], {
            duration: theme.transitions.duration.short,
          }),
        '&:hover': {
          color: 'secondary.main',
        },
        '&:focus-visible': {
          outline: '1px solid',
          outlineColor: 'primary.main',
          outlineOffset: 4,
        },
      }}
    >
      <Typography
        component="span"
        sx={{
          fontFamily: (theme) => theme.typography.fontFamily,
          fontSize: isFa ? '0.6875rem' : '0.65625rem',
          fontWeight: 400,
          letterSpacing: isFa ? 0 : '0.12em',
          textTransform: isFa ? 'none' : 'uppercase',
          lineHeight: 1.2,
        }}
      >
        {t('footer.enquiries')}
      </Typography>
      <Arrow size={13} strokeWidth={1.5} aria-hidden />
    </Box>
  );
}

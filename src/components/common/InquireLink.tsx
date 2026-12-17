import { Box, Typography } from '@mui/material';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CONTACT_INFO } from '@/constants/navigation';
import { useLanguage } from '@/hooks';

interface InquireLinkProps {
  onNavigate?: () => void;
}

/** Header CTA — starts a phone call (forms temporarily offline). */
export function InquireLink({ onNavigate }: InquireLinkProps) {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';
  const Arrow = isFa ? ArrowUpLeft : ArrowUpRight;

  return (
    <Box
      component="a"
      href={CONTACT_INFO.phoneHref}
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
        {t('actions.inquire')}
      </Typography>
      <Arrow size={13} strokeWidth={1.5} aria-hidden />
    </Box>
  );
}

import { Box, Typography, useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CONTACT_INFO } from '@/constants/navigation';
import { useContactInfo, useLanguage } from '@/hooks';

interface InquireLinkProps {
  onNavigate?: () => void;
  invert?: boolean;
}

/** Header CTA — desktop shows contact info; mobile starts a call. */
export function InquireLink({ onNavigate, invert = false }: InquireLinkProps) {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';
  const Arrow = isFa ? ArrowUpLeft : ArrowUpRight;
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));
  const { open } = useContactInfo();

  const handleClick = () => {
    onNavigate?.();
    if (isDesktop) open();
  };

  return (
    <Box
      component={isDesktop ? 'button' : 'a'}
      type={isDesktop ? 'button' : undefined}
      href={isDesktop ? undefined : CONTACT_INFO.phoneHref}
      onClick={handleClick}
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: isFa ? 1.25 : 1.125,
        textDecoration: 'none',
        color: invert ? '#F6F2EA' : 'text.primary',
        appearance: 'none',
        border: 0,
        background: 'none',
        cursor: 'pointer',
        p: 0,
        font: 'inherit',
        transition: (th) =>
          th.transitions.create(['opacity', 'color'], {
            duration: th.transitions.duration.short,
          }),
        '&:hover': {
          color: invert ? '#F6F2EA' : 'secondary.main',
          opacity: invert ? 0.82 : 1,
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
          fontFamily: (th) => th.typography.fontFamily,
          fontSize: '0.875rem',
          fontWeight: 500,
          letterSpacing: isFa ? 0 : '0.08em',
          textTransform: isFa ? 'none' : 'uppercase',
          lineHeight: 1.2,
        }}
      >
        {t('actions.inquire')}
      </Typography>
      <Arrow size={14} strokeWidth={1.5} aria-hidden />
    </Box>
  );
}

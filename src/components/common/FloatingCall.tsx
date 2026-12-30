import { Box, Button, useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Phone } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { CONTACT_INFO } from '@/constants/navigation';
import { useContactInfo } from '@/hooks/useContactInfo';

/** Fixed call FAB — olive brand color, follows scroll on every page. */
export function FloatingCall() {
  const { t } = useTranslation();
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));
  const { open } = useContactInfo();

  const sx = {
    position: 'fixed' as const,
    zIndex: (th: typeof theme) => th.zIndex.tooltip,
    insetInlineEnd: { xs: 16, md: 28 },
    bottom: { xs: 20, md: 28 },
    width: { xs: 52, md: 56 },
    height: { xs: 52, md: 56 },
    minWidth: 0,
    p: 0,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '50%',
    bgcolor: 'primary.main',
    color: 'primary.contrastText',
    boxShadow: '0 8px 24px rgba(30, 36, 25, 0.22)',
    textDecoration: 'none',
    transition: theme.transitions.create(['transform', 'box-shadow', 'background-color'], {
      duration: theme.transitions.duration.short,
    }),
    '&:hover': {
      bgcolor: 'primary.dark',
      transform: 'translateY(-2px) scale(1.04)',
      boxShadow: '0 12px 28px rgba(30, 36, 25, 0.28)',
    },
    '&:focus-visible': {
      outline: '2px solid',
      outlineColor: 'secondary.main',
      outlineOffset: 3,
    },
  };

  const icon = <Phone size={22} strokeWidth={1.6} aria-hidden />;

  if (isDesktop) {
    return (
      <Button type="button" onClick={open} aria-label={t('actions.call')} sx={sx}>
        {icon}
      </Button>
    );
  }

  return (
    <Box component="a" href={CONTACT_INFO.phoneHref} aria-label={t('actions.call')} sx={sx}>
      {icon}
    </Box>
  );
}

import { useEffect, useRef } from 'react';
import { Box, Stack, Typography } from '@mui/material';
import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { InquireLink, LanguageSwitcher, ThemeSwitcher } from '@/components/common';
import { PRIMARY_NAV } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { layout } from '@/app/theme/layout';
import { useLanguage } from '@/hooks';

interface MobileNavigationProps {
  id: string;
  open: boolean;
  onClose: () => void;
}

/**
 * Mobile menu overlay — no dedicated Pencil frame exists.
 * Built from desktop nav items + brand utilities, matching editorial type scale.
 */
export function MobileNavigation({ id, open, onClose }: MobileNavigationProps) {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';
  const firstLinkRef = useRef<HTMLAnchorElement | null>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    firstLinkRef.current?.focus();
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <Box
      id={id}
      role="dialog"
      aria-modal="true"
      aria-hidden={!open}
      aria-label={t('nav.menu')}
      sx={{
        position: 'fixed',
        inset: 0,
        top: layout.headerHeight.mobile,
        zIndex: (theme) => theme.zIndex.drawer,
        bgcolor: 'background.default',
        transform: open ? 'translateY(0)' : 'translateY(-0.5rem)',
        opacity: open ? 1 : 0,
        visibility: open ? 'visible' : 'hidden',
        pointerEvents: open ? 'auto' : 'none',
        transition: (theme) =>
          theme.transitions.create(['opacity', 'transform', 'visibility'], {
            duration: theme.transitions.duration.shorter,
          }),
        overflow: 'auto',
      }}
    >
      <Stack
        spacing={4}
        sx={{
          px: `${layout.gutter.xs}px`,
          pt: 4,
          pb: 12,
          minHeight: '100%',
        }}
      >
        <Box component="nav" aria-label={t('nav.primary')}>
          <Stack component="ul" spacing={2.5}>
            {PRIMARY_NAV.map((item, index) => (
              <Box component="li" key={item.key}>
                <Typography
                  component={NavLink}
                  to={item.path}
                  end={item.path === ROUTES.home}
                  ref={index === 0 ? firstLinkRef : undefined}
                  onClick={onClose}
                  sx={{
                    fontFamily: (theme) =>
                      isFa ? theme.typography.h3.fontFamily : theme.typography.h2.fontFamily,
                    fontWeight: isFa ? 500 : 300,
                    fontSize: isFa ? '1.75rem' : '2rem',
                    lineHeight: 1.15,
                    textDecoration: 'none',
                    color: 'text.primary',
                    letterSpacing: isFa ? 0 : '-0.01em',
                    '&.active': {
                      color: 'secondary.main',
                    },
                    '&:focus-visible': {
                      outline: '1px solid',
                      outlineColor: 'primary.main',
                      outlineOffset: 4,
                    },
                  }}
                >
                  {t(`nav.${item.key}`)}
                </Typography>
              </Box>
            ))}
          </Stack>
        </Box>

        <Box
          component="hr"
          aria-hidden
          sx={{ border: 0, m: 0, height: '1px', bgcolor: 'divider', width: '100%' }}
        />

        <Stack spacing={2.5} sx={{ mt: 'auto' }}>
          <InquireLink onNavigate={onClose} />
          <Stack
            direction="row"
            sx={{
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 2,
            }}
          >
            <LanguageSwitcher />
            <ThemeSwitcher />
          </Stack>
        </Stack>
      </Stack>
    </Box>
  );
}

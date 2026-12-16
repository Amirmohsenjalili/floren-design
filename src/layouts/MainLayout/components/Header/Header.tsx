import { useEffect, useId, useState } from 'react';
import { Box, ButtonBase, Typography, useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { NavLink } from 'react-router-dom';
import {
  Container,
  InquireLink,
  LanguageSwitcher,
  Logo,
  ThemeSwitcher,
} from '@/components/common';
import { PRIMARY_NAV } from '@/constants/navigation';
import { ROUTES } from '@/constants/routes';
import { layout } from '@/app/theme/layout';
import { useLanguage } from '@/hooks';
import { MobileNavigation } from '../MobileNavigation/MobileNavigation';

export function Header() {
  const theme = useTheme();
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const isMenuVisible = menuOpen && !isDesktop;

  useEffect(() => {
    if (!isMenuVisible) {
      return;
    }
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isMenuVisible]);

  return (
    <>
      <Box
        component="header"
        sx={{
          position: 'sticky',
          top: 0,
          zIndex: (t) => t.zIndex.appBar,
          bgcolor: 'background.default',
        }}
      >
        <Container
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            minHeight: {
              xs: layout.headerHeight.mobile,
              md: layout.headerHeight.desktop,
            },
            gap: 2,
          }}
        >
          {isDesktop ? (
            <>
              <Box sx={{ flex: '0 0 380px', maxWidth: '26%', minWidth: 0 }}>
                <Logo size="desktop" />
              </Box>

              <Box
                component="nav"
                aria-label={t('brand.name')}
                sx={{
                  flex: 1,
                  display: 'flex',
                  justifyContent: 'center',
                  gap: isFa ? `${layout.navLinkGap.desktopFa}px` : `${layout.navLinkGap.desktop}px`,
                  minWidth: 0,
                }}
              >
                {PRIMARY_NAV.map((item) => (
                  <Typography
                    key={item.key}
                    component={NavLink}
                    to={item.path}
                    end={item.path === ROUTES.home}
                    sx={{
                      fontFamily: (theme) => theme.typography.fontFamily,
                      fontSize: isFa ? '0.75rem' : '0.6875rem',
                      fontWeight: 400,
                      letterSpacing: isFa ? 0 : '0.06em',
                      textDecoration: 'none',
                      color: 'rgba(44, 51, 37, 0.8)',
                      whiteSpace: 'nowrap',
                      transition: (theme) =>
                        theme.transitions.create(['color', 'opacity'], {
                          duration: theme.transitions.duration.short,
                        }),
                      '&.active': {
                        color: 'text.primary',
                      },
                      '&:hover': {
                        color: 'text.primary',
                      },
                      '&:focus-visible': {
                        outline: '1px solid',
                        outlineColor: 'primary.main',
                        outlineOffset: 4,
                      },
                      '[data-theme="dark"] &': {
                        color: 'rgba(220, 224, 212, 0.72)',
                        '&.active, &:hover': {
                          color: 'text.primary',
                        },
                      },
                    }}
                  >
                    {t(`nav.${item.key}`)}
                  </Typography>
                ))}
              </Box>

              <Box
                sx={{
                  flex: '0 0 380px',
                  maxWidth: '26%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  gap: 2,
                  minWidth: 0,
                }}
              >
                <LanguageSwitcher />
                <ThemeSwitcher />
                <Box
                  aria-hidden
                  sx={{
                    width: '1px',
                    height: 14,
                    bgcolor: 'rgba(44, 51, 37, 0.2)',
                    '[data-theme="dark"] &': {
                      bgcolor: 'rgba(220, 224, 212, 0.2)',
                    },
                  }}
                />
                <InquireLink />
              </Box>
            </>
          ) : (
            <>
              <Logo size="mobile" />
              <ButtonBase
                onClick={() => setMenuOpen((open) => !open)}
                aria-label={isMenuVisible ? t('actions.closeMenu') : t('actions.openMenu')}
                aria-expanded={isMenuVisible}
                aria-controls={menuId}
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1.25,
                  color: 'text.primary',
                  py: 0.5,
                  px: 0.25,
                  borderRadius: 0,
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
                    fontSize: isFa ? '0.625rem' : '0.5625rem',
                    letterSpacing: isFa ? 0 : '0.14em',
                    textTransform: isFa ? 'none' : 'uppercase',
                  }}
                >
                  {isMenuVisible ? t('nav.close') : t('nav.menu')}
                </Typography>
                {isMenuVisible ? (
                  <X size={17} strokeWidth={1.5} />
                ) : (
                  <Menu size={17} strokeWidth={1.5} />
                )}
              </ButtonBase>
            </>
          )}
        </Container>

        <Box
          aria-hidden
          sx={{
            height: '1px',
            mx: {
              xs: `${layout.gutter.xs}px`,
              sm: `${layout.gutter.sm}px`,
              md: `${layout.gutter.md}px`,
              lg: `${layout.gutter.lg}px`,
            },
            bgcolor: 'divider',
          }}
        />
      </Box>

      <MobileNavigation
        id={menuId}
        open={isMenuVisible}
        onClose={() => setMenuOpen(false)}
      />
    </>
  );
}

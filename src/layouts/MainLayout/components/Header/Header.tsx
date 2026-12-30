import { useEffect, useId, useState } from 'react';
import { Box, ButtonBase, Typography, useMediaQuery } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { NavLink, useLocation } from 'react-router-dom';
import { Container, InquireLink, LanguageSwitcher, Logo, ThemeSwitcher } from '@/components/common';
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
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuId = useId();
  const isMenuVisible = menuOpen && !isDesktop;
  const overlay = !scrolled && !isMenuVisible;

  useEffect(() => {
    setMenuOpen(false);
    setScrolled(window.scrollY > 24);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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

  const navColor = overlay ? 'rgba(246, 242, 234, 0.92)' : 'rgba(44, 51, 37, 0.8)';
  const navActive = overlay ? '#F6F2EA' : undefined;
  const overlayShadow = overlay ? '0 1px 14px rgba(22, 26, 18, 0.45)' : 'none';

  return (
    <>
      <Box
        component="header"
        sx={{
          position: 'fixed',
          top: 0,
          insetInline: 0,
          zIndex: (t) => t.zIndex.appBar,
          bgcolor: overlay ? 'transparent' : 'background.default',
          backgroundImage: overlay
            ? 'linear-gradient(180deg, rgba(22, 26, 18, 0.42) 0%, rgba(22, 26, 18, 0) 100%)'
            : 'none',
          color: overlay ? '#F6F2EA' : 'text.primary',
          transition: 'background-color 220ms ease, color 220ms ease, background-image 220ms ease',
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
              <Box sx={{ flex: '0 0 auto', minWidth: 0 }}>
                <Logo size="desktop" invert={overlay} />
              </Box>

              <Box
                component="nav"
                aria-label={t('nav.primary')}
                sx={{
                  flex: 1,
                  display: 'flex',
                  justifyContent: 'center',
                  minWidth: 0,
                }}
              >
                <Box
                  component="ul"
                  sx={{
                    display: 'flex',
                    justifyContent: 'center',
                    gap: isFa ? '28px' : '32px',
                    minWidth: 0,
                  }}
                >
                  {PRIMARY_NAV.map((item) => (
                    <Box component="li" key={item.key} sx={{ display: 'flex' }}>
                      <Typography
                        component={NavLink}
                        to={item.path}
                        end={item.path === ROUTES.home}
                        sx={{
                          fontFamily: (th) => th.typography.fontFamily,
                          fontSize: '0.875rem',
                          fontWeight: 400,
                          letterSpacing: isFa ? 0 : '0.06em',
                          textDecoration: 'none',
                          color: navColor,
                          textShadow: overlayShadow,
                          whiteSpace: 'nowrap',
                          transition: (th) =>
                            th.transitions.create(['color', 'opacity'], {
                              duration: th.transitions.duration.short,
                            }),
                          '&.active': {
                            color: navActive ?? 'text.primary',
                          },
                          '&:hover': {
                            color: overlay ? '#F6F2EA' : 'text.primary',
                          },
                          '&:focus-visible': {
                            outline: '1px solid',
                            outlineColor: overlay ? '#F6F2EA' : 'primary.main',
                            outlineOffset: 4,
                          },
                          '[data-theme="dark"] &': overlay
                            ? undefined
                            : {
                                color: 'rgba(220, 224, 212, 0.72)',
                                '&.active, &:hover': {
                                  color: 'text.primary',
                                },
                              },
                        }}
                      >
                        {t(`nav.${item.key}`)}
                      </Typography>
                    </Box>
                  ))}
                </Box>
              </Box>

              <Box
                sx={{
                  flex: '0 0 auto',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-end',
                  gap: 2,
                  minWidth: 0,
                }}
              >
                <LanguageSwitcher invert={overlay} />
                <ThemeSwitcher invert={overlay} />
                <Box
                  aria-hidden
                  sx={{
                    width: '1px',
                    height: 14,
                    bgcolor: overlay ? 'rgba(246, 242, 234, 0.28)' : 'rgba(44, 51, 37, 0.2)',
                  }}
                />
                <InquireLink invert={overlay} />
              </Box>
            </>
          ) : (
            <>
              <Logo size="mobile" invert={overlay} />
              <ButtonBase
                onClick={() => setMenuOpen((open) => !open)}
                aria-label={isMenuVisible ? t('actions.closeMenu') : t('actions.openMenu')}
                aria-expanded={isMenuVisible}
                aria-controls={menuId}
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1.25,
                  color: overlay ? '#F6F2EA' : 'text.primary',
                  textShadow: overlayShadow,
                  py: 0.5,
                  px: 0.25,
                  borderRadius: 0,
                  '&:focus-visible': {
                    outline: '1px solid',
                    outlineColor: overlay ? '#F6F2EA' : 'primary.main',
                    outlineOffset: 4,
                  },
                }}
              >
                <Typography
                  component="span"
                  sx={{
                    fontFamily: (th) => th.typography.fontFamily,
                    fontSize: '0.8125rem',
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
          component="hr"
          aria-hidden
          sx={{
            border: 0,
            m: 0,
            height: '1px',
            mx: {
              xs: `${layout.gutter.xs}px`,
              sm: `${layout.gutter.sm}px`,
              md: `${layout.gutter.md}px`,
              lg: `${layout.gutter.lg}px`,
            },
            bgcolor: overlay ? 'rgba(246, 242, 234, 0.18)' : 'divider',
          }}
        />
      </Box>

      <MobileNavigation id={menuId} open={isMenuVisible} onClose={() => setMenuOpen(false)} />
    </>
  );
}

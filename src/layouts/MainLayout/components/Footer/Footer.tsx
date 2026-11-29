import type { ReactNode } from 'react';
import { Box, Link as MuiLink, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Container, LanguageSwitcher } from '@/components/common';
import {
  CONTACT_INFO,
  FOOTER_FOLLOW,
  FOOTER_FOLLOW_MOBILE,
  FOOTER_NAVIGATE,
  FOOTER_NAVIGATE_MOBILE,
  type FooterNavItem,
} from '@/constants/navigation';
import { useLanguage } from '@/hooks';

function FooterColumnLabel({ children }: { children: string }) {
  const { language } = useLanguage();

  return (
    <Typography
      component="p"
      sx={{
        m: 0,
        fontFamily: 'inherit',
        fontSize: { xs: '0.46875rem', md: language === 'fa' ? '0.5625rem' : '0.53125rem' },
        letterSpacing: language === 'fa' ? '0.02em' : '0.16em',
        textTransform: language === 'fa' ? 'none' : 'uppercase',
        color: '#C4C9B2',
        lineHeight: 1.4,
      }}
    >
      {children}
    </Typography>
  );
}

function FooterTextLink({ item }: { item: FooterNavItem }) {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const label = t(item.labelKey);

  const sx = {
    display: 'block',
    fontFamily: 'inherit',
    fontSize: { xs: '0.6875rem', md: '0.78125rem' },
    lineHeight: 1.45,
    color: 'rgba(246, 242, 234, 0.9)',
    textDecoration: 'none',
    letterSpacing: language === 'fa' ? 0 : '0.01em',
    transition: 'color 160ms ease',
    '&:hover': { color: '#D6A183' },
    '&:focus-visible': {
      outline: '1px solid #F6F2EA',
      outlineOffset: 3,
    },
  };

  if (item.path) {
    return (
      <Typography component={RouterLink} to={item.path} sx={sx}>
        {label}
      </Typography>
    );
  }

  return (
    <Typography
      component={MuiLink}
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      sx={sx}
    >
      {label}
    </Typography>
  );
}

function FooterColumn({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Stack spacing={{ xs: 1.25, md: 2 }} sx={{ minWidth: 0 }}>
      <FooterColumnLabel>{label}</FooterColumnLabel>
      {children}
    </Stack>
  );
}

export function Footer() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';

  const bodySx = {
    m: 0,
    fontFamily: 'inherit',
    fontSize: { xs: '0.6875rem', md: '0.78125rem' },
    lineHeight: 1.45,
    color: 'rgba(246, 242, 234, 0.9)',
  };

  const bodyLinkSx = {
    ...bodySx,
    display: 'block',
    textDecoration: 'none',
    transition: 'color 160ms ease',
    '&:hover': { color: '#D6A183' },
  };

  const metaSx = {
    m: 0,
    fontFamily: 'inherit',
    fontSize: { xs: '0.46875rem', md: '0.53125rem' },
    letterSpacing: isFa ? '0.02em' : '0.08em',
    textTransform: isFa ? ('none' as const) : ('uppercase' as const),
    color: '#C4C9B2',
    lineHeight: 1.4,
  };

  return (
    <Box
      component="footer"
      sx={{
        position: 'relative',
        mt: 'auto',
        color: '#F6F2EA',
        overflow: 'hidden',
        backgroundImage: 'url(/bg-footer-photo.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          inset: 0,
          bgcolor: 'rgba(30, 36, 25, 0.72)',
        }}
      />
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(180deg, rgba(30,36,25,0.15) 0%, rgba(30,36,25,0.55) 100%)',
        }}
      />

      <Container
        sx={{
          position: 'relative',
          zIndex: 1,
          py: { xs: 4.5, md: 11 },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            gap: { xs: 2, md: 4 },
            mb: { xs: 3, md: 6 },
          }}
        >
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography
              component="p"
              sx={{
                m: 0,
                fontFamily: isFa
                  ? '"Amiri", "Vazirmatn", serif'
                  : '"Cormorant Garamond", "Times New Roman", serif',
                fontWeight: 400,
                fontSize: { xs: '2rem', md: isFa ? '6.5rem' : '7rem' },
                lineHeight: 1.05,
                letterSpacing: isFa ? 0 : '0.02em',
                color: '#F6F2EA',
              }}
            >
              {t('brand.wordmark')}
            </Typography>
            <Typography
              sx={{
                display: { xs: 'block', md: 'none' },
                mt: 0.75,
                fontFamily: 'inherit',
                fontSize: '0.4375rem',
                letterSpacing: isFa ? 0 : '0.14em',
                textTransform: isFa ? 'none' : 'uppercase',
                color: '#C4C9B2',
              }}
            >
              {t('brand.studio')}
            </Typography>
            <Typography
              sx={{
                mt: { xs: 2, md: 0 },
                display: { xs: 'block', md: 'none' },
                maxWidth: 320,
                fontFamily: isFa
                  ? '"Amiri", "Vazirmatn", serif'
                  : '"Cormorant Garamond", "Times New Roman", serif',
                fontSize: '1.0625rem',
                lineHeight: 1.35,
                color: 'rgba(246, 242, 234, 0.85)',
              }}
            >
              {t('brand.tagline')}
            </Typography>
          </Box>

          <Box
            component="img"
            src="/logo-monogram.png"
            alt=""
            sx={{
              width: { xs: 76, md: 168 },
              height: { xs: 68, md: 150 },
              objectFit: 'cover',
              flexShrink: 0,
              alignSelf: { xs: 'flex-start', md: 'center' },
            }}
          />

          <Typography
            sx={{
              display: { xs: 'none', md: 'block' },
              flex: 1,
              maxWidth: 494,
              textAlign: 'end',
              alignSelf: 'center',
              fontFamily: isFa
                ? '"Amiri", "Vazirmatn", serif'
                : '"Cormorant Garamond", "Times New Roman", serif',
              fontSize: isFa ? '1.4375rem' : '1.375rem',
              lineHeight: 1.4,
              color: 'rgba(246, 242, 234, 0.85)',
            }}
          >
            {t('brand.tagline')}
          </Typography>
        </Box>

        <Box
          aria-hidden
          sx={{
            height: '1px',
            width: '100%',
            bgcolor: 'rgba(246, 242, 234, 0.14)',
            mb: { xs: 3, md: 5.5 },
          }}
        />

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr 1fr',
              md: 'repeat(4, minmax(0, 1fr))',
            },
            columnGap: { xs: 3, md: 6 },
            rowGap: { xs: 3.5, md: 0 },
            mb: { xs: 4, md: 6 },
          }}
        >
          <FooterColumn label={t('footer.atelier')}>
            <Typography sx={bodySx}>{t('footer.addressLine1')}</Typography>
            <Typography sx={bodySx}>{t('footer.addressLine2')}</Typography>
            <MuiLink href={CONTACT_INFO.phoneHref} sx={bodyLinkSx}>
              {t('footer.phone')}
            </MuiLink>
          </FooterColumn>

          <FooterColumn label={t('footer.enquiries')}>
            <MuiLink href={`mailto:${CONTACT_INFO.emailAtelier}`} sx={bodyLinkSx}>
              {t('footer.emailAtelier')}
            </MuiLink>
            <MuiLink
              href={`mailto:${CONTACT_INFO.emailPress}`}
              sx={{ ...bodyLinkSx, display: { xs: 'none', md: 'block' } }}
            >
              {t('footer.emailPress')}
            </MuiLink>
          </FooterColumn>

          <FooterColumn label={t('footer.navigate')}>
            {FOOTER_NAVIGATE.map((item) => (
              <Box key={item.labelKey} sx={{ display: { xs: 'none', md: 'block' } }}>
                <FooterTextLink item={item} />
              </Box>
            ))}
            {FOOTER_NAVIGATE_MOBILE.map((item) => (
              <Box key={`mobile-${item.labelKey}`} sx={{ display: { xs: 'block', md: 'none' } }}>
                <FooterTextLink item={item} />
              </Box>
            ))}
          </FooterColumn>

          <FooterColumn label={t('footer.follow')}>
            {FOOTER_FOLLOW.map((item) => (
              <Box key={item.labelKey} sx={{ display: { xs: 'none', md: 'block' } }}>
                <FooterTextLink item={item} />
              </Box>
            ))}
            {FOOTER_FOLLOW_MOBILE.map((item) => (
              <Box key={`mobile-${item.labelKey}`} sx={{ display: { xs: 'block', md: 'none' } }}>
                <FooterTextLink item={item} />
              </Box>
            ))}
          </FooterColumn>
        </Box>

        <Box
          aria-hidden
          sx={{
            height: '1px',
            width: '100%',
            bgcolor: 'rgba(246, 242, 234, 0.14)',
            mb: { xs: 2.5, md: 4 },
          }}
        />

        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 2,
            flexWrap: 'wrap',
          }}
        >
          <Typography sx={{ ...metaSx, display: { xs: 'none', md: 'block' } }}>
            {t('footer.copyright')}
          </Typography>
          <Typography sx={{ ...metaSx, display: { xs: 'block', md: 'none' } }}>
            {t('footer.copyrightShort')}
          </Typography>
          <Typography
            sx={{
              ...metaSx,
              display: { xs: 'none', md: 'block' },
              textAlign: 'center',
              flex: 1,
            }}
          >
            {t('footer.locations')}
          </Typography>
          <Typography
            sx={{
              ...metaSx,
              display: { xs: 'none', md: 'block' },
              textAlign: 'end',
            }}
          >
            {t('footer.credit')}
          </Typography>
          <Box sx={{ display: { xs: 'block', md: 'none' }, marginInlineStart: 'auto' }}>
            <LanguageSwitcher invert />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

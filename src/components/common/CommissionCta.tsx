import { Box, Typography, useMediaQuery, type BoxProps } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { CONTACT_INFO } from '@/constants/navigation';
import { useContactInfo, useLanguage } from '@/hooks';
import { Container } from './Container';

export interface CommissionCtaProps extends BoxProps {
  /** Small overline — Pencil "CTA Eyebrow". */
  eyebrow: string;
  /** Main line — Pencil "CTA Headline". */
  headline: string;
  /** Link text — Pencil "CTA Link Label". */
  linkLabel: string;
  /** Supporting note — Pencil "CTA Note". */
  note?: string;
  /** Defaults to phone call while forms are offline. */
  href?: string;
}

/**
 * Shared pre-footer CTA band from Pencil (Portfolio / Detail / Services / About).
 * Same structure on every page; copy comes from props.
 */
export function CommissionCta({
  eyebrow,
  headline,
  linkLabel,
  note,
  href = CONTACT_INFO.phoneHref,
  sx,
  ...props
}: CommissionCtaProps) {
  const { language } = useLanguage();
  const isFa = language === 'fa';
  const Arrow = isFa ? ArrowUpLeft : ArrowUpRight;
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'));
  const { open } = useContactInfo();
  const isPhoneCta = href === CONTACT_INFO.phoneHref;

  return (
    <Box
      component="section"
      {...props}
      sx={[
        {
          bgcolor: 'background.default',
          borderBlockStart: '1px solid',
          borderColor: 'divider',
          py: { xs: 5.5, md: 8 },
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      <Container>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1.4fr) minmax(240px, 0.55fr)' },
            columnGap: { md: 8 },
            rowGap: { xs: 4, md: 0 },
            alignItems: { md: 'end' },
          }}
        >
          <Box>
            <Typography
              component="p"
              sx={{
                m: 0,
                mb: { xs: 1.5, md: 2 },
                fontFamily: (theme) => theme.typography.fontFamily,
                fontSize: { xs: isFa ? '0.75rem' : '0.75rem', md: isFa ? '0.75rem' : '0.75rem' },
                fontWeight: 400,
                letterSpacing: isFa ? 0 : '0.175em',
                textTransform: isFa ? 'none' : 'uppercase',
                color: 'secondary.main',
              }}
            >
              {eyebrow}
            </Typography>

            <Typography
              component="p"
              sx={{
                m: 0,
                maxWidth: { md: 780 },
                fontFamily: (theme) => theme.typography.h1.fontFamily,
                fontWeight: isFa ? 400 : 300,
                fontSize: {
                  xs: isFa ? '1.5rem' : '1.625rem',
                  md: isFa ? '2.25rem' : '2.375rem',
                },
                lineHeight: { xs: 1.3, md: 1.2 },
                letterSpacing: isFa ? 0 : '-0.01em',
                color: 'text.primary',
              }}
            >
              {headline}
            </Typography>
          </Box>

          <Box sx={{ justifySelf: { md: isFa ? 'start' : 'end' }, maxWidth: { md: 280 } }}>
            <Box
              component={isPhoneCta && isDesktop ? 'button' : 'a'}
              type={isPhoneCta && isDesktop ? 'button' : undefined}
              href={isPhoneCta && isDesktop ? undefined : href}
              onClick={isPhoneCta && isDesktop ? open : undefined}
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1.5,
                textDecoration: 'none',
                color: 'primary.contrastText',
                bgcolor: 'primary.main',
                px: 2.5,
                minHeight: 48,
                mb: note ? 1.5 : 0,
                appearance: 'none',
                border: 0,
                cursor: 'pointer',
                font: 'inherit',
                transition: (th) =>
                  th.transitions.create(['background-color', 'color'], {
                    duration: th.transitions.duration.short,
                  }),
                '&:hover': { bgcolor: 'primary.dark' },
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
                {linkLabel}
              </Typography>
              <Arrow size={15} strokeWidth={1.5} aria-hidden />
            </Box>

            {note ? (
              <Typography
                sx={{
                  m: 0,
                  fontFamily: (theme) =>
                    isFa ? theme.typography.fontFamily : theme.typography.h1.fontFamily,
                  fontSize: { xs: '0.9375rem', md: '1rem' },
                  fontStyle: isFa ? 'normal' : 'italic',
                  lineHeight: isFa ? 1.9 : 1.45,
                  color: 'text.secondary',
                }}
              >
                {note}
              </Typography>
            ) : null}
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

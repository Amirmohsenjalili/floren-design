import { Box, Typography, type BoxProps } from '@mui/material';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import { Container } from './Container';
import { ROUTES } from '@/constants/routes';
import { useLanguage } from '@/hooks';

export interface CommissionCtaProps extends BoxProps {
  /** Small overline — Pencil "CTA Eyebrow". */
  eyebrow: string;
  /** Main line — Pencil "CTA Headline". */
  headline: string;
  /** Link text — Pencil "CTA Link Label". */
  linkLabel: string;
  /** Supporting note — Pencil "CTA Note". */
  note?: string;
  /** Defaults to contact. */
  to?: string;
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
  to = ROUTES.contact,
  sx,
  ...props
}: CommissionCtaProps) {
  const { language } = useLanguage();
  const isFa = language === 'fa';
  const Arrow = isFa ? ArrowUpLeft : ArrowUpRight;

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
                fontSize: { xs: isFa ? '0.625rem' : '0.5rem', md: isFa ? '0.625rem' : '0.5625rem' },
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
                  xs: isFa ? '1.625rem' : '1.75rem',
                  md: isFa ? '2.75rem' : '2.875rem',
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
              component={RouterLink}
              to={to}
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1.5,
                textDecoration: 'none',
                color: 'text.primary',
                mb: note ? 1.5 : 0,
                transition: (theme) =>
                  theme.transitions.create('color', {
                    duration: theme.transitions.duration.short,
                  }),
                '&:hover': { color: 'secondary.main' },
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
                  fontSize: { xs: isFa ? '0.6875rem' : '0.53125rem', md: isFa ? '0.6875rem' : '0.65625rem' },
                  fontWeight: 400,
                  letterSpacing: isFa ? 0 : '0.16em',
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
                  fontSize: { xs: isFa ? '0.6875rem' : '0.9375rem', md: isFa ? '0.6875rem' : '1.0625rem' },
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

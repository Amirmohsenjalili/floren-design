import { Box, Typography, type BoxProps } from '@mui/material';
import { Container } from './Container';
import { useLanguage } from '@/hooks';

export interface PageHeaderProps extends Omit<BoxProps, 'title'> {
  /** Small overline — Pencil "Header Label" (e.g. SERVICES). */
  label: string;
  /** Opposite meta — Pencil "Header Index" (optional on some mobile layouts). */
  index?: string;
  /**
   * Page title. Pass a string, newline-separated string, or an array of lines.
   * On LTR, the last line is italic by default (Pencil).
   */
  title: string | string[];
  /** Supporting copy — Pencil "Header Intro". */
  intro?: string;
  /** Override which title lines are italic (0-based). */
  italicLines?: number[];
  /** Hide index below md (matches Services/About/Contact mobile). */
  hideIndexOnMobile?: boolean;
}

function normalizeTitleLines(title: string | string[]): string[] {
  if (Array.isArray(title)) {
    return title.map((line) => line.trim()).filter(Boolean);
  }
  return title
    .split(/\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

/**
 * Shared inner-page header from Pencil (Portfolio / Services / About / Contact).
 * Label + Index row, hairline rule, then title + intro.
 */
export function PageHeader({
  label,
  index,
  title,
  intro,
  italicLines,
  hideIndexOnMobile = true,
  sx,
  ...props
}: PageHeaderProps) {
  const { language } = useLanguage();
  const isFa = language === 'fa';
  const lines = normalizeTitleLines(title);
  const italicSet =
    italicLines ??
    (isFa || lines.length < 2 ? [] : [lines.length - 1]);

  return (
    <Box
      component="header"
      {...props}
      sx={[
        {
          bgcolor: 'background.default',
          pt: { xs: 6.5, md: 13 },
          pb: { xs: 5, md: 8 },
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      <Container>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            gap: 2,
            mb: { xs: 2, md: 2.75 },
          }}
        >
          <Typography
            component="p"
            sx={{
              m: 0,
              fontFamily: (theme) => theme.typography.fontFamily,
              fontSize: { xs: isFa ? '0.65625rem' : '0.53125rem', md: isFa ? '0.65625rem' : '0.625rem' },
              fontWeight: 400,
              letterSpacing: isFa ? 0 : { xs: '0.16em', md: '0.175em' },
              textTransform: isFa ? 'none' : 'uppercase',
              color: 'secondary.main',
              lineHeight: 1.4,
            }}
          >
            {label}
          </Typography>

          {index ? (
            <Typography
              component="p"
              sx={{
                m: 0,
                display: hideIndexOnMobile ? { xs: 'none', md: 'block' } : 'block',
                fontFamily: (theme) => theme.typography.fontFamily,
                fontSize: { xs: isFa ? '0.59375rem' : '0.5rem', md: isFa ? '0.59375rem' : '0.59375rem' },
                fontWeight: 400,
                letterSpacing: isFa ? 0 : { xs: '0.14em', md: '0.15em' },
                textTransform: isFa ? 'none' : 'uppercase',
                color: 'secondary.main',
                lineHeight: 1.4,
                textAlign: 'end',
                maxWidth: { md: 480 },
              }}
            >
              {index}
            </Typography>
          ) : null}
        </Box>

        <Box
          aria-hidden
          sx={{
            width: '100%',
            height: '1px',
            bgcolor: 'divider',
            mb: { xs: 3.5, md: 5.5 },
          }}
        />

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1.15fr) minmax(0, 0.85fr)' },
            columnGap: { md: 6 },
            rowGap: { xs: 3, md: 0 },
            alignItems: { md: 'end' },
          }}
        >
          <Typography
            component="h1"
            sx={{
              m: 0,
              fontFamily: (theme) => theme.typography.h1.fontFamily,
              fontWeight: isFa ? 400 : 300,
              fontSize: {
                xs: isFa ? '2.25rem' : '2.25rem',
                md: isFa ? 'clamp(3.5rem, 5.2vw, 5.125rem)' : 'clamp(4.5rem, 5.8vw, 5.75rem)',
              },
              lineHeight: 1,
              letterSpacing: isFa ? 0 : '-0.02em',
              color: 'text.primary',
            }}
          >
            {lines.map((line, i) => (
              <Box
                key={`${line}-${i}`}
                component="span"
                sx={{
                  display: 'block',
                  fontStyle: italicSet.includes(i) ? 'italic' : 'normal',
                }}
              >
                {line}
              </Box>
            ))}
          </Typography>

          {intro ? (
            <Typography
              sx={{
                m: 0,
                maxWidth: { xs: '100%', md: 440 },
                justifySelf: { md: 'end' },
                fontFamily: (theme) => theme.typography.fontFamily,
                fontSize: { xs: isFa ? '0.8125rem' : '0.78125rem', md: isFa ? '0.8125rem' : '0.875rem' },
                lineHeight: 1.85,
                color: 'text.secondary',
                pb: { md: 0.5 },
              }}
            >
              {intro}
            </Typography>
          ) : null}
        </Box>
      </Container>
    </Box>
  );
}

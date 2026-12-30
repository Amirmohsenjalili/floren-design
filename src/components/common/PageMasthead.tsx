import { Box, Typography } from '@mui/material';
import { layout } from '@/app/theme/layout';
import { brandColors } from '@/app/theme/tokens';
import { useLanguage } from '@/hooks';
import { SmartImage } from './SmartImage';

interface PageMastheadProps {
  label: string;
  title: string;
  intro?: string;
  index?: string;
  image: string;
  imageAlt: string;
}

function titleLines(title: string): string[] {
  return title
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

/** Cinematic inner-page opening, matching the home hero. */
export function PageMasthead({ label, title, intro, index, image, imageAlt }: PageMastheadProps) {
  const { language } = useLanguage();
  const isFa = language === 'fa';
  const lines = titleLines(title);

  return (
    <Box
      component="section"
      data-masthead=""
      aria-labelledby="page-masthead-title"
      sx={{
        position: 'relative',
        minHeight: { xs: '78svh', md: '72svh' },
        display: 'flex',
        alignItems: 'flex-end',
        overflow: 'hidden',
        bgcolor: brandColors.oliveDeep,
      }}
    >
      <SmartImage
        src={image}
        alt={imageAlt}
        priority
        sizes="100vw"
        sx={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectPosition: 'center',
        }}
      />

      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          inset: 0,
          background: [
            'linear-gradient(180deg, rgba(22, 26, 18, 0.55) 0%, rgba(22, 26, 18, 0.18) 32%, rgba(22, 26, 18, 0.34) 58%, rgba(22, 26, 18, 0.82) 100%)',
            'linear-gradient(90deg, rgba(22, 26, 18, 0.28) 0%, rgba(22, 26, 18, 0.06) 52%, rgba(22, 26, 18, 0.22) 100%)',
          ].join(', '),
        }}
      />

      <Box
        sx={{
          position: 'relative',
          zIndex: 1,
          width: '100%',
          maxWidth: layout.pageMaxWidth,
          mx: 'auto',
          px: {
            xs: `${layout.gutter.xs}px`,
            sm: `${layout.gutter.sm}px`,
            md: `${layout.gutter.md}px`,
            lg: `${layout.gutter.lg}px`,
          },
          pt: { xs: 14, md: 16 },
          pb: { xs: 5.5, md: 7 },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            gap: 2,
            mb: { xs: 1.5, md: 2 },
          }}
        >
          <Typography
            component="p"
            sx={{
              m: 0,
              fontSize: '0.8125rem',
              letterSpacing: isFa ? 0 : '0.14em',
              textTransform: isFa ? 'none' : 'uppercase',
              color: 'rgba(246, 242, 234, 0.9)',
              textShadow: '0 1px 18px rgba(22, 26, 18, 0.45)',
            }}
          >
            {label}
          </Typography>
          {index ? (
            <Typography
              component="p"
              sx={{
                m: 0,
                display: 'block',
                fontSize: '0.8125rem',
                color: 'rgba(246, 242, 234, 0.72)',
                textAlign: 'end',
              }}
            >
              {index}
            </Typography>
          ) : null}
        </Box>

        <Typography
          id="page-masthead-title"
          component="h1"
          sx={{
            m: 0,
            mb: intro ? { xs: 2, md: 2.5 } : 0,
            maxWidth: 860,
            fontFamily: (theme) => theme.typography.h1.fontFamily,
            fontWeight: isFa ? 500 : 400,
            fontSize: {
              xs: isFa ? '2.15rem' : '2.35rem',
              md: isFa ? 'clamp(2.6rem, 4.2vw, 4rem)' : 'clamp(2.8rem, 4.5vw, 4.25rem)',
            },
            lineHeight: isFa ? 1.22 : 1.08,
            letterSpacing: isFa ? 0 : '-0.02em',
            color: brandColors.ivory,
            textShadow: '0 2px 28px rgba(22, 26, 18, 0.4)',
          }}
        >
          {lines.map((line, i) => (
            <Box
              key={`${line}-${i}`}
              component="span"
              sx={{
                display: 'block',
                fontStyle: !isFa && lines.length > 1 && i === lines.length - 1 ? 'italic' : 'normal',
              }}
            >
              {line}
              {i < lines.length - 1 ? ' ' : null}
            </Box>
          ))}
        </Typography>

        {intro ? (
          <Typography
            sx={{
              m: 0,
              maxWidth: 560,
              fontSize: { xs: '1rem', md: '1.0625rem' },
              lineHeight: isFa ? 1.9 : 1.75,
              color: 'rgba(246, 242, 234, 0.92)',
              textShadow: '0 1px 16px rgba(22, 26, 18, 0.4)',
            }}
          >
            {intro}
          </Typography>
        ) : null}
      </Box>
    </Box>
  );
}

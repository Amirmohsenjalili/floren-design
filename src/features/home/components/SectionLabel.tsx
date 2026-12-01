import { Box, Typography } from '@mui/material';
import { useLanguage } from '@/hooks';

interface SectionLabelProps {
  number?: string;
  label: string;
  invert?: boolean;
}

export function SectionLabel({ number, label, invert = false }: SectionLabelProps) {
  const { language } = useLanguage();
  const isFa = language === 'fa';

  return (
    <Box
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 1.75,
      }}
    >
      {number ? (
        <Typography
          component="span"
          sx={{
            fontFamily: (theme) => theme.typography.fontFamily,
            fontSize: '0.5625rem',
            letterSpacing: isFa ? 0 : '0.08em',
            color: invert ? '#D6A183' : 'secondary.main',
            lineHeight: 1,
          }}
        >
          {number}
        </Typography>
      ) : null}
      {number ? (
        <Box
          aria-hidden
          sx={{
            width: 26,
            height: 1,
            bgcolor: invert ? 'rgba(179, 185, 162, 0.4)' : 'divider',
          }}
        />
      ) : null}
      <Typography
        component="span"
        sx={{
          fontFamily: (theme) => theme.typography.fontFamily,
          fontSize: '0.5625rem',
          letterSpacing: isFa ? 0 : '0.14em',
          textTransform: isFa ? 'none' : 'uppercase',
          color: invert ? '#B3B9A2' : 'text.secondary',
          lineHeight: 1,
        }}
      >
        {label}
      </Typography>
    </Box>
  );
}

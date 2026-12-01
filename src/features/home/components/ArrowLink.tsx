import { Box, Typography } from '@mui/material';
import { ArrowUpRight } from 'lucide-react';
import { Link as RouterLink } from 'react-router-dom';
import { useLanguage } from '@/hooks';

interface ArrowLinkProps {
  to: string;
  children: string;
  underline?: boolean;
}

export function ArrowLink({ to, children, underline = false }: ArrowLinkProps) {
  const { language } = useLanguage();
  const isFa = language === 'fa';

  return (
    <Box
      component={RouterLink}
      to={to}
      sx={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: 1.25,
        textDecoration: 'none',
        color: 'text.primary',
        width: 'fit-content',
        transition: (theme) =>
          theme.transitions.create(['color'], { duration: theme.transitions.duration.short }),
        '&:hover': { color: 'secondary.main' },
        '&:focus-visible': {
          outline: '1px solid',
          outlineColor: 'primary.main',
          outlineOffset: 4,
        },
      }}
    >
      <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.5 }}>
        <Typography
          component="span"
          sx={{
            fontFamily: (theme) => theme.typography.fontFamily,
            fontSize: isFa ? '0.6875rem' : '0.625rem',
            letterSpacing: isFa ? 0 : '0.12em',
            textTransform: isFa ? 'none' : 'uppercase',
            lineHeight: 1.2,
          }}
        >
          {children}
        </Typography>
        <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden />
      </Box>
      {underline ? (
        <Box
          aria-hidden
          sx={{
            width: '100%',
            minWidth: 120,
            height: 1,
            bgcolor: 'rgba(44, 51, 37, 0.3)',
            '[data-theme="dark"] &': { bgcolor: 'rgba(220, 224, 212, 0.3)' },
          }}
        />
      ) : null}
    </Box>
  );
}

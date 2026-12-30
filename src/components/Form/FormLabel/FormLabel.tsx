import { useLanguage } from '@/hooks';
import { Typography } from '@mui/material';

export function FieldLabel({ children }: { children: string }) {
  const { language } = useLanguage();
  const isFa = language === 'fa';

  return (
    <Typography
      component="span"
      sx={{
        display: 'block',
        m: 0,
        mb: 1.5,
        fontFamily: 'inherit',
        fontSize: isFa ? '0.75rem' : '0.75rem',
        letterSpacing: isFa ? 0 : '0.15em',
        textTransform: isFa ? 'none' : 'uppercase',
        color: 'text.secondary',
        lineHeight: 1.4,
      }}
    >
      {children}
    </Typography>
  );
}

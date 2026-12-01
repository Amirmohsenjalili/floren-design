import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Container } from '@/components/common';
import { useLanguage } from '@/hooks';

/** Desktop-only editorial interlude — omitted on Pencil mobile home. */
export function Interlude() {
  const { t } = useTranslation('home');
  const { language } = useLanguage();
  const isFa = language === 'fa';

  return (
    <Box
      component="section"
      sx={{
        display: { xs: 'none', md: 'block' },
        bgcolor: 'background.default',
        py: 10,
      }}
    >
      <Container>
        <Box
          sx={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 1.875,
            mb: 4,
          }}
        >
          <Box aria-hidden sx={{ width: 38, height: 1, bgcolor: 'secondary.main' }} />
          <Typography
            sx={{
              m: 0,
              fontFamily: (theme) => theme.typography.fontFamily,
              fontSize: '0.5625rem',
              letterSpacing: isFa ? 0 : '0.14em',
              textTransform: isFa ? 'none' : 'uppercase',
              color: 'text.secondary',
            }}
          >
            {t('interlude.label')}
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.6fr) minmax(0, 0.7fr)',
            gap: 6,
            alignItems: 'start',
          }}
        >
          <Typography
            component="p"
            sx={{
              m: 0,
              maxWidth: 940,
              fontFamily: isFa
                ? '"Amiri", "Vazirmatn", serif'
                : '"Cormorant Garamond", "Times New Roman", serif',
              fontWeight: 300,
              fontSize: isFa ? '3.625rem' : '3.875rem',
              lineHeight: 1.15,
              color: 'text.primary',
            }}
          >
            {t('interlude.statement')}
          </Typography>

          <Box sx={{ pt: 2.5 }}>
            <Box aria-hidden sx={{ width: 44, height: 1, bgcolor: 'divider', mb: 2 }} />
            <Typography
              sx={{
                m: 0,
                maxWidth: 316,
                fontFamily: (theme) => theme.typography.fontFamily,
                fontSize: isFa ? '0.78125rem' : '0.8125rem',
                lineHeight: 1.6,
                color: 'text.secondary',
              }}
            >
              {t('interlude.aside')}
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
}

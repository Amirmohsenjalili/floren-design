import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/hooks';
import { homeMedia } from '../data/homeMedia';
import { SectionLabel } from './SectionLabel';

export function StudioStatement() {
  const { t } = useTranslation('home');
  const { language } = useLanguage();
  const isFa = language === 'fa';

  return (
    <Box
      component="section"
      sx={{
        display: 'grid',
        gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 0.9fr) minmax(0, 1.1fr)' },
        bgcolor: 'primary.main',
        color: '#F6F2EA',
        minHeight: { md: 940 },
      }}
    >
      <Box
        sx={{
          position: 'relative',
          minHeight: { xs: 360, md: 'auto' },
          overflow: 'hidden',
        }}
      >
        <Box
          component="img"
          src={homeMedia.studio}
          alt={t('studio.imageAlt')}
          loading="lazy"
          sx={{
            width: '100%',
            height: { xs: 'auto', md: '100%' },
            minHeight: { xs: 360, md: '100%' },
            objectFit: 'cover',
            display: 'block',
            position: { md: 'absolute' },
            inset: { md: 0 },
            aspectRatio: '390 / 420',
            '@media (min-width:900px)': {
              aspectRatio: 'unset',
            },
          }}
        />
      </Box>

      <Box
        sx={{
          px: { xs: 3, md: 8 },
          py: { xs: 6, md: 10 },
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <Box sx={{ mb: 3.5 }}>
          <SectionLabel number={t('studio.number')} label={t('studio.label')} invert />
        </Box>

        <Typography
          component="h2"
          sx={{
            m: 0,
            mb: 4,
            maxWidth: 640,
            fontFamily: isFa
              ? '"Amiri", "Vazirmatn", serif'
              : '"Cormorant Garamond", "Times New Roman", serif',
            fontWeight: 300,
            fontSize: { xs: '1.75rem', md: '2.75rem' },
            lineHeight: 1.25,
            color: '#F6F2EA',
          }}
        >
          <Box component="span" sx={{ display: { xs: 'none', md: 'inline' } }}>
            {t('studio.quote')}
          </Box>
          <Box component="span" sx={{ display: { xs: 'inline', md: 'none' } }}>
            {t('studio.quoteMobile')}
          </Box>
        </Typography>

        <Box
          aria-hidden
          sx={{
            width: { xs: '100%', md: 640 },
            maxWidth: '100%',
            height: 1,
            bgcolor: 'rgba(246, 242, 234, 0.15)',
            mb: 4,
          }}
        />

        <Box
          sx={{
            display: { xs: 'none', md: 'grid' },
            gridTemplateColumns: '1fr 1fr',
            gap: 4,
            maxWidth: 640,
            mb: 6,
          }}
        >
          <Typography
            sx={{
              m: 0,
              fontFamily: (theme) => theme.typography.fontFamily,
              fontSize: '0.84375rem',
              lineHeight: 1.7,
              color: 'rgba(246, 242, 234, 0.7)',
            }}
          >
            {t('studio.body1')}
          </Typography>
          <Typography
            sx={{
              m: 0,
              fontFamily: (theme) => theme.typography.fontFamily,
              fontSize: '0.84375rem',
              lineHeight: 1.7,
              color: 'rgba(246, 242, 234, 0.7)',
            }}
          >
            {t('studio.body2')}
          </Typography>
        </Box>

        <Typography
          sx={{
            display: { xs: 'block', md: 'none' },
            m: 0,
            mb: 5,
            fontFamily: (theme) => theme.typography.fontFamily,
            fontSize: '0.8125rem',
            lineHeight: 1.7,
            color: 'rgba(246, 242, 234, 0.7)',
          }}
        >
          {t('studio.bodyMobile')}
        </Typography>

        <Box>
          <Typography
            sx={{
              m: 0,
              mb: 0.75,
              fontFamily: isFa
                ? '"Amiri", "Vazirmatn", serif'
                : '"Cormorant Garamond", "Times New Roman", serif',
              fontSize: { xs: '1.25rem', md: '1.5rem' },
              color: '#F6F2EA',
            }}
          >
            {t('studio.signature')}
          </Typography>
          <Typography
            sx={{
              m: 0,
              fontFamily: (theme) => theme.typography.fontFamily,
              fontSize: '0.53125rem',
              letterSpacing: isFa ? 0 : '0.12em',
              textTransform: isFa ? 'none' : 'uppercase',
              color: '#B3B9A2',
            }}
          >
            {t('studio.role')}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

import { Box, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Container } from '@/components/common';
import { useLanguage } from '@/hooks';
import { homeProcessSteps } from '../data/homeMedia';
import { SectionLabel } from './SectionLabel';

export function Process() {
  const { t } = useTranslation('home');
  const { language } = useLanguage();
  const isFa = language === 'fa';

  return (
    <Box
      component="section"
      sx={{
        bgcolor: (theme) =>
          theme.palette.mode === 'light' ? '#EDE4DC' : theme.palette.background.paper,
        py: { xs: 8, md: 11.5 },
      }}
    >
      <Container>
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: { md: 'flex-end' },
            gap: 3,
            mb: { xs: 4, md: 5 },
          }}
        >
          <Box>
            <Box sx={{ mb: 2.5 }}>
              <SectionLabel number={t('process.number')} label={t('process.label')} />
            </Box>
            <Typography
              component="h2"
              sx={{
                m: 0,
                fontFamily: isFa
                  ? '"Amiri", "Vazirmatn", serif'
                  : '"Cormorant Garamond", "Times New Roman", serif',
                fontWeight: 300,
                fontSize: { xs: '2.5rem', md: '3.5rem' },
                lineHeight: 1.05,
                color: 'text.primary',
              }}
            >
              <Box component="span" sx={{ display: 'block' }}>
                {t('process.title1')}
              </Box>
              <Box component="span" sx={{ display: 'block' }}>
                {t('process.title2')}
              </Box>
            </Typography>
          </Box>
          <Typography
            sx={{
              m: 0,
              maxWidth: 400,
              fontFamily: (theme) => theme.typography.fontFamily,
              fontSize: '0.84375rem',
              lineHeight: 1.6,
              color: 'text.secondary',
            }}
          >
            <Box component="span" sx={{ display: { xs: 'none', md: 'inline' } }}>
              {t('process.aside')}
            </Box>
            <Box component="span" sx={{ display: { xs: 'inline', md: 'none' } }}>
              {t('process.asideMobile')}
            </Box>
          </Typography>
        </Box>

        <Box sx={{ height: 1, bgcolor: 'divider', mb: { xs: 4, md: 5 } }} />

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: '1fr 1fr',
              md: 'repeat(4, minmax(0, 1fr))',
            },
            gap: { xs: 4, md: 3 },
            mb: { xs: 5, md: 6 },
          }}
        >
          {homeProcessSteps.map((step) => (
            <Box key={step.key}>
              <Box
                component="img"
                src={step.image}
                alt=""
                loading="lazy"
                sx={{
                  width: '100%',
                  aspectRatio: '300 / 210',
                  objectFit: 'cover',
                  display: 'block',
                  mb: 2.5,
                }}
              />
              <Typography
                sx={{
                  m: 0,
                  mb: 1,
                  fontFamily: isFa
                    ? '"Amiri", "Vazirmatn", serif'
                    : '"Cormorant Garamond", "Times New Roman", serif',
                  fontSize: '0.625rem',
                  color: '#A9764F',
                  letterSpacing: isFa ? 0 : '0.08em',
                }}
              >
                {t(`process.steps.${step.key}.numeral`)}
              </Typography>
              <Typography
                component="h3"
                sx={{
                  m: 0,
                  mb: 1.25,
                  fontFamily: isFa
                    ? '"Amiri", "Vazirmatn", serif'
                    : '"Cormorant Garamond", "Times New Roman", serif',
                  fontWeight: 400,
                  fontSize: '1.625rem',
                  lineHeight: 1.2,
                  color: 'text.primary',
                }}
              >
                {t(`process.steps.${step.key}.title`)}
              </Typography>
              <Typography
                sx={{
                  m: 0,
                  fontFamily: (theme) => theme.typography.fontFamily,
                  fontSize: '0.8125rem',
                  lineHeight: 1.55,
                  color: 'text.secondary',
                }}
              >
                <Box component="span" sx={{ display: { xs: 'none', md: 'inline' } }}>
                  {t(`process.steps.${step.key}.description`)}
                </Box>
                <Box component="span" sx={{ display: { xs: 'inline', md: 'none' } }}>
                  {t(`process.steps.${step.key}.descriptionMobile`)}
                </Box>
              </Typography>
            </Box>
          ))}
        </Box>

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            gap: 2,
          }}
        >
          <Typography
            sx={{
              m: 0,
              fontFamily: (theme) => theme.typography.fontFamily,
              fontSize: '0.53125rem',
              letterSpacing: isFa ? 0 : '0.1em',
              textTransform: isFa ? 'none' : 'uppercase',
              color: 'text.secondary',
            }}
          >
            {t('process.note')}
          </Typography>
          <Typography
            sx={{
              m: 0,
              fontFamily: isFa
                ? '"Amiri", "Vazirmatn", serif'
                : '"Cormorant Garamond", "Times New Roman", serif',
              fontSize: '1.0625rem',
              color: 'text.secondary',
              textAlign: { md: 'end' },
            }}
          >
            {t('process.noteRight')}
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}

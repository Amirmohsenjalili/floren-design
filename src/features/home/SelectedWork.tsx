import { Column } from '@/components/common/Column';
import { Grid } from '@/components/common/Grid';
import { useLanguage } from '@/hooks';
import { Box, Container, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';

export function SelectedWork() {
  const { t } = useTranslation();
  const { language } = useLanguage();
  const isFa = language === 'fa';

  return (
    <Box
      component="header"
      sx={[
        {
          bgcolor: 'background.default',
          pt: { xs: 6.5, md: 13 },
          pb: { xs: 5, md: 8 },
        },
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
              fontSize: {
                xs: isFa ? '0.65625rem' : '0.53125rem',
                md: isFa ? '0.65625rem' : '0.625rem',
              },
              fontWeight: 400,
              letterSpacing: isFa ? 0 : { xs: '0.16em', md: '0.175em' },
              textTransform: isFa ? 'none' : 'uppercase',
              color: 'secondary.main',
              lineHeight: 1.4,
            }}
          >
            {t('home.selectedWork.label')}
          </Typography>

          {t('home.selectedWork.index') ? (
            <Typography
              component="p"
              sx={{
                m: 0,
                fontFamily: (theme) => theme.typography.fontFamily,
                fontSize: {
                  xs: isFa ? '0.59375rem' : '0.5rem',
                  md: isFa ? '0.59375rem' : '0.59375rem',
                },
                fontWeight: 400,
                letterSpacing: isFa ? 0 : { xs: '0.14em', md: '0.15em' },
                textTransform: isFa ? 'none' : 'uppercase',
                color: 'secondary.main',
                lineHeight: 1.4,
                textAlign: 'end',
                maxWidth: { md: 480 },
              }}
            >
              {t('home.selectedWork.index')}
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
        <Grid spacing={4}>
          <Column size={{ md: 8 }}>
            <Box
              component="img"
              src="/selected-1.png"
              alt={t('home.hero.imageAlt')}
              fetchPriority="low"
              sx={{
                display: 'block',
                width: '100%',
                height: '80%',
                objectFit: 'cover',
              }}
            />
          </Column>
          <Column size={{ md: 4 }}>
            <Box
              component="img"
              src="/selected-2.png"
              alt={t('home.hero.imageAlt')}
              fetchPriority="high"
              sx={{
                display: 'block',
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
          </Column>
          <Column size={{ md: 4 }}>
            <Box
              component="img"
              src="/selected-3.png"
              alt={t('home.hero.imageAlt')}
              fetchPriority="high"
              sx={{
                display: 'block',
                width: '100%',
                height: '80%',
                objectFit: 'cover',
              }}
            />
          </Column>
          <Column size={{ md: 8 }}>
            <Box
              component="img"
              src="/selected-4.png"
              alt={t('home.hero.imageAlt')}
              fetchPriority="high"
              sx={{
                display: 'block',
                width: '100%',
                height: '60%',
                objectFit: 'cover',
              }}
            />
          </Column>
        </Grid>
      </Container>
    </Box>
  );
}

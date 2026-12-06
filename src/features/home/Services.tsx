import { Column } from '@/components/common/Column';
import { Grid } from '@/components/common/Grid';
import { useLanguage } from '@/hooks';
import { Box, Container, IconButton, Stack, Typography, useTheme } from '@mui/material';
import { ArrowUpLeft, ArrowUpRightIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export function Services({ isDesktop }: { isDesktop: boolean }) {
  const { t } = useTranslation();
  const theme = useTheme();
  const { language } = useLanguage();
  const isFa = language === 'fa';
  return (
    <Container>
      <Grid>
        <Column size={{ sx: 12, md: 5 }}>
          <Stack spacing={2}>
            <Stack direction={'row'} spacing={2} sx={{ alignItems: 'center' }}>
              <Typography variant="caption" color="secondary">
                {t('home.services.num')}
              </Typography>
              <Typography variant="caption" color="textDisabled">
                {t('home.services.label')}
              </Typography>
            </Stack>
            <Typography variant="h3">{t('home.services.title')}</Typography>
            <Typography variant="caption" color="primary">
              {t('home.services.description')}
            </Typography>
          </Stack>
          <Box
            component="img"
            src="/services.png"
            alt={t('about.atelierImageAlt')}
            fetchPriority="low"
            sx={{
              mt: 10,
              width: '100%',
              minHeight: '530px',
              objectFit: 'cover',
            }}
          />
          <Typography variant="caption" color="textDisabled">
            {t('home.services.imgDec')}
          </Typography>
        </Column>
        <Column size={{ sx: 12, md: 7 }}>
          <Stack spacing={isDesktop ? 0 : 2} sx={{ px: isDesktop ? 8 : 2, py: isDesktop ? 4 : 2 }}>
            <Stack spacing={isDesktop ? 4 : 2} sx={{ p: isDesktop ? 1 : 0 }}>
              <Stack
                spacing={2}
                sx={{
                  pt: isDesktop ? 4 : 2,
                  borderTop: `1px solid ${theme.palette.grey[300]}`,
                }}
              >
                <Stack
                  spacing={2}
                  direction={'row'}
                  sx={{ justifyContent: 'space-between', alignItems: 'center' }}
                >
                  <Typography variant="caption" color={'secondary'}>
                    {t('home.services.items.01.num')}
                  </Typography>

                  <Typography variant="h4" color={theme.palette.primary.dark}>
                    {t('home.services.items.01.title')}
                  </Typography>
                  <IconButton>
                    {isFa ? (
                      <ArrowUpLeft size={16} strokeWidth={1.5} aria-hidden />
                    ) : (
                      <ArrowUpRightIcon size={16} />
                    )}
                  </IconButton>
                </Stack>
                <Typography variant="caption" color={theme.palette.primary.dark} sx={{ px: 4 }}>
                  {t('home.services.items.01.description')}
                </Typography>
              </Stack>
            </Stack>
            <Stack spacing={isDesktop ? 4 : 2} sx={{ p: isDesktop ? 4 : 0 }}>
              <Stack
                spacing={2}
                sx={{
                  pt: 4,
                  borderTop: `1px solid ${theme.palette.grey[300]}`,
                }}
              >
                <Stack
                  spacing={2}
                  direction={'row'}
                  sx={{ justifyContent: 'space-between', alignItems: 'center' }}
                >
                  <Typography variant="caption" color={'secondary'}>
                    {t('home.services.items.02.num')}
                  </Typography>

                  <Typography variant="h4" color={theme.palette.primary.dark}>
                    {t('home.services.items.02.title')}
                  </Typography>
                  <IconButton>
                    {isFa ? (
                      <ArrowUpLeft size={16} strokeWidth={1.5} aria-hidden />
                    ) : (
                      <ArrowUpRightIcon size={16} />
                    )}
                  </IconButton>
                </Stack>
                <Typography variant="caption" color={theme.palette.primary.dark} sx={{ px: 4 }}>
                  {t('home.services.items.02.description')}
                </Typography>
              </Stack>
            </Stack>
            <Stack spacing={isDesktop ? 4 : 2} sx={{ p: isDesktop ? 4 : 0 }}>
              <Stack
                spacing={2}
                sx={{
                  pt: isDesktop ? 4 : 2,
                  borderTop: `1px solid ${theme.palette.grey[300]}`,
                }}
              >
                <Stack
                  spacing={2}
                  direction={'row'}
                  sx={{ justifyContent: 'space-between', alignItems: 'center' }}
                >
                  <Typography variant="caption" color={'secondary'}>
                    {t('home.services.items.03.num')}
                  </Typography>

                  <Typography variant="h4" color={theme.palette.primary.dark}>
                    {t('home.services.items.03.title')}
                  </Typography>
                  <IconButton>
                    {isFa ? (
                      <ArrowUpLeft size={16} strokeWidth={1.5} aria-hidden />
                    ) : (
                      <ArrowUpRightIcon size={16} />
                    )}
                  </IconButton>
                </Stack>
                <Typography variant="caption" color={theme.palette.primary.dark} sx={{ px: 4 }}>
                  {t('home.services.items.03.description')}
                </Typography>
              </Stack>
            </Stack>
            <Stack spacing={isDesktop ? 4 : 2} sx={{ p: isDesktop ? 4 : 0 }}>
              <Stack
                spacing={2}
                sx={{
                  pt: isDesktop ? 4 : 2,
                  borderTop: `1px solid ${theme.palette.grey[300]}`,
                }}
              >
                <Stack
                  spacing={2}
                  direction={'row'}
                  sx={{ justifyContent: 'space-between', alignItems: 'center' }}
                >
                  <Typography variant="caption" color={'secondary'}>
                    {t('home.services.items.04.num')}
                  </Typography>

                  <Typography variant="h4" color={theme.palette.primary.dark}>
                    {t('home.services.items.04.title')}
                  </Typography>
                  <IconButton>
                    {isFa ? (
                      <ArrowUpLeft size={16} strokeWidth={1.5} aria-hidden />
                    ) : (
                      <ArrowUpRightIcon size={16} />
                    )}
                  </IconButton>
                </Stack>
                <Typography variant="caption" color={theme.palette.primary.dark} sx={{ px: 4 }}>
                  {t('home.services.items.04.description')}
                </Typography>
              </Stack>
            </Stack>
            <Stack spacing={isDesktop ? 4 : 2} sx={{ p: isDesktop ? 4 : 0 }}>
              <Stack
                spacing={2}
                sx={{
                  pt: isDesktop ? 4 : 2,
                  borderTop: `1px solid ${theme.palette.grey[300]}`,
                }}
              >
                <Stack
                  spacing={2}
                  direction={'row'}
                  sx={{ justifyContent: 'space-between', alignItems: 'center' }}
                >
                  <Typography variant="caption" color={'secondary'}>
                    {t('home.services.items.05.num')}
                  </Typography>

                  <Typography variant="h4" color={theme.palette.primary.dark}>
                    {t('home.services.items.05.title')}
                  </Typography>
                  <IconButton>
                    {isFa ? (
                      <ArrowUpLeft size={16} strokeWidth={1.5} aria-hidden />
                    ) : (
                      <ArrowUpRightIcon size={16} />
                    )}
                  </IconButton>
                </Stack>
                <Typography variant="caption" color={theme.palette.primary.dark} sx={{ px: 4 }}>
                  {t('home.services.items.05.description')}
                </Typography>
              </Stack>
            </Stack>
          </Stack>
        </Column>
      </Grid>
    </Container>
  );
}

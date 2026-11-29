import { Box, Stack, Typography } from '@mui/material';
import { Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Container, LanguageSwitcher, ThemeSwitcher } from '@/components/common';

/**
 * Structural MainLayout only.
 * Header / footer visuals will be implemented from Pencil Nav & Footer components later.
 */
export function MainLayout() {
  const { t } = useTranslation();

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100dvh',
        bgcolor: 'background.default',
        color: 'text.primary',
      }}
    >
      <Box
        component="header"
        sx={{
          borderBlockEnd: '1px solid',
          borderColor: 'divider',
          py: 1.5,
        }}
      >
        <Container>
          <Stack
            direction="row"
            sx={{
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 2,
            }}
          >
            <Typography
              variant="h6"
              component="p"
              sx={{
                fontFamily: (theme) => theme.typography.h6.fontFamily,
                fontWeight: 400,
                m: 0,
              }}
            >
              {t('brand.name')}
            </Typography>
            <Stack
              direction="row"
              sx={{
                alignItems: 'center',
                gap: 0.5,
              }}
            >
              <LanguageSwitcher />
              <ThemeSwitcher />
            </Stack>
          </Stack>
        </Container>
      </Box>

      <Outlet />

      <Box
        component="footer"
        sx={{
          mt: 'auto',
          borderBlockStart: '1px solid',
          borderColor: 'divider',
          py: 2,
        }}
      >
        <Container>
          <Typography variant="caption" color="textSecondary">
            {t('brand.name')} — {t('brand.tagline')}
          </Typography>
        </Container>
      </Box>
    </Box>
  );
}

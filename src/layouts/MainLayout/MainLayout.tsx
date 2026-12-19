import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FloatingCall } from '@/components/common/FloatingCall';
import { ScrollToTop } from '@/components/common/ScrollToTop';
import { JsonLd } from '@/components/seo/JsonLd';
import { Header } from './components/Header/Header';
import { Footer } from './components/Footer/Footer';

/** Shared website shell from Pencil Nav + Footer components. */
export function MainLayout() {
  const { t } = useTranslation();

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        minHeight: '100dvh',
        bgcolor: 'background.default',
        color: 'text.primary',
      }}
    >
      <ScrollToTop />
      <JsonLd />
      <Box
        component="a"
        href="#main-content"
        sx={{
          position: 'absolute',
          insetInlineStart: 16,
          top: 12,
          zIndex: (theme) => theme.zIndex.tooltip + 1,
          px: 2,
          py: 1,
          bgcolor: 'background.paper',
          color: 'text.primary',
          textDecoration: 'none',
          transform: 'translateY(-160%)',
          '&:focus': { transform: 'translateY(0)' },
        }}
      >
        {t('actions.skipToContent')}
      </Box>
      <Header />
      <Box
        component="div"
        sx={{
          flex: 1,
          width: '100%',
          minWidth: 0,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Outlet />
      </Box>
      <Footer />
      <FloatingCall />
    </Box>
  );
}

import { Box } from '@mui/material';
import { Outlet } from 'react-router-dom';
import { FloatingCall } from '@/components/common/FloatingCall';
import { ScrollToTop } from '@/components/common/ScrollToTop';
import { JsonLd } from '@/components/seo/JsonLd';
import { Header } from './components/Header/Header';
import { Footer } from './components/Footer/Footer';

/** Shared website shell from Pencil Nav + Footer components. */
export function MainLayout() {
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
      <ScrollToTop />
      <JsonLd />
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

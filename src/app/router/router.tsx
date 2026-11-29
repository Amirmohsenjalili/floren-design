/* eslint-disable react-refresh/only-export-components -- route module exports router config, not UI components */
import { lazy, Suspense, type ReactNode } from 'react';
import { createBrowserRouter } from 'react-router-dom';
import { LoadingFallback } from '@/components/feedback';
import { MainLayout } from '@/layouts/MainLayout';
import { ROUTES } from './routes';

const HomePage = lazy(() => import('@/features/home').then((m) => ({ default: m.HomePage })));
const PortfolioPage = lazy(() =>
  import('@/features/portfolio').then((m) => ({ default: m.PortfolioPage })),
);
const PortfolioDetailPage = lazy(() =>
  import('@/features/portfolio').then((m) => ({ default: m.PortfolioDetailPage })),
);
const ServicesPage = lazy(() =>
  import('@/features/services').then((m) => ({ default: m.ServicesPage })),
);
const AboutPage = lazy(() => import('@/features/about').then((m) => ({ default: m.AboutPage })));
const ContactPage = lazy(() =>
  import('@/features/contact').then((m) => ({ default: m.ContactPage })),
);
const ProcessPage = lazy(() =>
  import('@/features/process').then((m) => ({ default: m.ProcessPage })),
);
const JournalPage = lazy(() =>
  import('@/features/journal').then((m) => ({ default: m.JournalPage })),
);
const NotFoundPage = lazy(() =>
  import('@/features/not-found').then((m) => ({ default: m.NotFoundPage })),
);

function withSuspense(element: ReactNode) {
  return <Suspense fallback={<LoadingFallback />}>{element}</Suspense>;
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: withSuspense(<HomePage />) },
      { path: ROUTES.portfolio.slice(1), element: withSuspense(<PortfolioPage />) },
      {
        path: 'portfolio/:slug',
        element: withSuspense(<PortfolioDetailPage />),
      },
      { path: ROUTES.services.slice(1), element: withSuspense(<ServicesPage />) },
      { path: ROUTES.about.slice(1), element: withSuspense(<AboutPage />) },
      { path: ROUTES.contact.slice(1), element: withSuspense(<ContactPage />) },
      { path: ROUTES.process.slice(1), element: withSuspense(<ProcessPage />) },
      { path: ROUTES.journal.slice(1), element: withSuspense(<JournalPage />) },
      { path: '*', element: withSuspense(<NotFoundPage />) },
    ],
  },
]);

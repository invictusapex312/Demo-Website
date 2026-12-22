import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { LanguageProvider } from './context/LanguageContext';
import { Layout } from './components/Layout';
import { PageSkeleton } from './components/PageSkeleton';
import { ErrorBoundary } from './components/ErrorBoundary';

const HomePage = lazy(() => import('./pages/HomePage'));
const MenuPage = lazy(() => import('./pages/MenuPage'));
const OffersPage = lazy(() => import('./pages/OffersPage'));
const DeliveryPage = lazy(() => import('./pages/DeliveryPage'));
const ReservationsPage = lazy(() => import('./pages/ReservationsPage'));
const StoryPage = lazy(() => import('./pages/StoryPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function AppRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<PageSkeleton />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/menu" element={<MenuPage />} />
          <Route path="/offers" element={<OffersPage />} />
          <Route path="/delivery" element={<DeliveryPage />} />
          <Route path="/reservations" element={<ReservationsPage />} />
          <Route path="/reservation" element={<Navigate to="/reservations" replace />} />
          <Route path="/our-story" element={<StoryPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/reviews" element={<Navigate to="/" replace />} />
          <Route path="/opinie" element={<Navigate to="/" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ErrorBoundary>
        <LanguageProvider>
          <BrowserRouter>
            <Layout>
              <AppRoutes />
            </Layout>
          </BrowserRouter>
        </LanguageProvider>
      </ErrorBoundary>
    </MotionConfig>
  );
}

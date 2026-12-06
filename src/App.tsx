import { Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { lazyWithPreload } from './routes/lazyWithPreload';

export const ServicesPage = lazyWithPreload(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage }))
);
export const ServiceDetailPage = lazyWithPreload(() =>
  import('./pages/ServiceDetailPage').then((m) => ({ default: m.ServiceDetailPage }))
);
export const OurWorkPage = lazyWithPreload(() =>
  import('./pages/OurWorkPage').then((m) => ({ default: m.OurWorkPage }))
);
export const ProjectDetailPage = lazyWithPreload(() =>
  import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage }))
);
export const IndustriesPage = lazyWithPreload(() =>
  import('./pages/IndustriesPage').then((m) => ({ default: m.IndustriesPage }))
);
export const PricingPage = lazyWithPreload(() =>
  import('./pages/PricingPage').then((m) => ({ default: m.PricingPage }))
);
export const HowItWorksPage = lazyWithPreload(() =>
  import('./pages/HowItWorksPage').then((m) => ({ default: m.HowItWorksPage }))
);
export const AboutPage = lazyWithPreload(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
export const ResourcesPage = lazyWithPreload(() =>
  import('./pages/ResourcesPage').then((m) => ({ default: m.ResourcesPage }))
);
export const ArticleDetailPage = lazyWithPreload(() =>
  import('./pages/ArticleDetailPage').then((m) => ({ default: m.ArticleDetailPage }))
);
export const BookConsultationPage = lazyWithPreload(() =>
  import('./pages/BookConsultationPage').then((m) => ({ default: m.BookConsultationPage }))
);
export const GetQuotePage = lazyWithPreload(() =>
  import('./pages/GetQuotePage').then((m) => ({ default: m.GetQuotePage }))
);
export const ContactPage = lazyWithPreload(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
export const PortalPage = lazyWithPreload(() =>
  import('./pages/PortalPage').then((m) => ({ default: m.PortalPage }))
);
export const ServerErrorPage = lazyWithPreload(() =>
  import('./pages/ServerErrorPage').then((m) => ({ default: m.ServerErrorPage }))
);
export const NotFoundPage = lazyWithPreload(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function RouteLoadingFallback() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-9 w-9 animate-spin rounded-full border-3 border-[#DCE8F7] border-t-[#0759D1]" />
        <p className="text-xs font-semibold uppercase tracking-wider text-[#60738D]">
          Loading VM Nexora...
        </p>
      </div>
    </div>
  );
}

export function App() {
  return (
    <ErrorBoundary>
      <LazyMotion features={domAnimation}>
        <MotionConfig reducedMotion="user">
          <Layout>
            <Suspense fallback={<RouteLoadingFallback />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/services/:slug" element={<ServiceDetailPage />} />
                <Route path="/our-work" element={<OurWorkPage />} />
                <Route path="/our-work/:slug" element={<ProjectDetailPage />} />
                <Route path="/projects" element={<Navigate to="/our-work" replace />} />
                <Route path="/industries" element={<IndustriesPage />} />
                <Route path="/pricing" element={<PricingPage />} />
                <Route path="/how-it-works" element={<HowItWorksPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/resources" element={<ResourcesPage />} />
                <Route path="/resources/:slug" element={<ArticleDetailPage />} />
                <Route path="/book-consultation" element={<BookConsultationPage />} />
                <Route path="/get-a-quote" element={<GetQuotePage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/portal" element={<PortalPage />} />
                <Route path="/500" element={<ServerErrorPage />} />
                <Route path="/404" element={<NotFoundPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </Layout>
        </MotionConfig>
      </LazyMotion>
    </ErrorBoundary>
  );
}

export default App;

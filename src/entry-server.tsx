import { renderToString } from 'react-dom/server';
import { Route, Routes, StaticRouter } from 'react-router-dom';
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { OurWorkPage } from './pages/OurWorkPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { IndustriesPage } from './pages/IndustriesPage';
import { PricingPage } from './pages/PricingPage';
import { HowItWorksPage } from './pages/HowItWorksPage';
import { AboutPage } from './pages/AboutPage';
import { ResourcesPage } from './pages/ResourcesPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { BookConsultationPage } from './pages/BookConsultationPage';
import { GetQuotePage } from './pages/GetQuotePage';
import { ContactPage } from './pages/ContactPage';
import { PortalPage } from './pages/PortalPage';
import { ServerErrorPage } from './pages/ServerErrorPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ALL_INDEXABLE_SEO_ROUTES, findSeoRoute } from './data/seoRoutes';
import { DEFAULT_OG_IMAGE, SITE_URL, buildCanonicalUrl } from './lib/seoConfig';

export { ALL_INDEXABLE_SEO_ROUTES, DEFAULT_OG_IMAGE, SITE_URL, buildCanonicalUrl, findSeoRoute };

export function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <LazyMotion features={domAnimation}>
        <MotionConfig reducedMotion="user">
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/:slug" element={<ServiceDetailPage />} />
              <Route path="/our-work" element={<OurWorkPage />} />
              <Route path="/our-work/:slug" element={<ProjectDetailPage />} />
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
          </Layout>
        </MotionConfig>
      </LazyMotion>
    </StaticRouter>
  );
}

import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, MapPin } from 'lucide-react';
import { SERVICE_LANDING_PAGES } from '../data/services';
import { findSeoRoute } from '../data/seoRoutes';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageTransition, ScrollReveal } from '../components/animations/MotionPrimitives';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Button } from '../components/common/Button';
import { CTASection } from '../components/sections/CTASection';
import { NotFoundPage } from './NotFoundPage';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service = SERVICE_LANDING_PAGES.find((s) => s.slug === slug);
  const seo = findSeoRoute(service ? `/services/${service.slug}` : '');

  useDocumentMeta({
    title: seo?.title ?? service?.seoTitle ?? 'Service | VM Nexora Solutions',
    description:
      seo?.description ??
      service?.seoDescription ??
      'Technology services from VM Nexora Solutions in Hyderabad.',
    canonicalPath: service ? `/services/${service.slug}` : '/services',
    jsonLd: seo?.jsonLd,
  });

  if (!service) {
    return <NotFoundPage />;
  }

  const otherServices = SERVICE_LANDING_PAGES.filter((s) => s.slug !== service.slug);

  return (
    <PageTransition>
      <section className="relative overflow-hidden border-b border-[#DCE8F7] bg-gradient-to-b from-[#F1F7FF] to-white py-12 sm:py-18">
        <div className="corporate-grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Services', path: '/services' },
              { name: service.h1, path: `/services/${service.slug}` },
            ]}
          />

          <div className="mt-5 max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#DCE8F7] bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0759D1] shadow-sm">
              <MapPin className="h-3.5 w-3.5" />
              <span>{service.eyebrow}</span>
            </span>

            <h1 className="mt-4 text-[clamp(1.75rem,3.8vw,3rem)] leading-[1.18] font-extrabold tracking-tight text-[#092B59]">
              {service.h1}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#60738D] sm:text-lg">
              {service.intro}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button
                to={`/get-a-quote`}
                size="lg"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                {service.isAcademicPricing ? 'View Academic Quote' : 'Request a Custom Quote'}
              </Button>
              <Button to="/book-consultation" variant="outline" size="lg">
                Book Free Consultation
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <ScrollReveal className="space-y-6 lg:col-span-7">
              <div className="rounded-3xl border border-[#DCE8F7] bg-white p-6 shadow-card sm:p-8">
                <h2 className="text-2xl font-bold text-[#092B59]">
                  What We Deliver
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#60738D] sm:text-base">
                  {service.localFocus}
                </p>

                <ul className="mt-6 space-y-3">
                  {service.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm font-medium text-[#102A50] sm:text-base">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0759D1]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-[#DCE8F7] bg-[#F1F7FF]/55 p-6 sm:p-8">
                <h2 className="text-xl font-bold text-[#092B59]">
                  Technologies &amp; Stack
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {service.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-xl border border-[#DCE8F7] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0759D1]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.08} className="space-y-6 lg:col-span-5">
              <div className="rounded-3xl border border-[#DCE8F7] bg-white p-6 shadow-card sm:p-7">
                <span className="text-xs font-bold uppercase tracking-wider text-[#2684FF]">
                  Pricing &amp; Engagement
                </span>
                <h2 className="mt-2 text-xl font-bold text-[#092B59]">
                  {service.pricingDisplay}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#60738D]">
                  {service.isAcademicPricing
                    ? 'Fixed student pricing applies exclusively to Academic Project Development (₹9,999/- Essential and ₹14,999/- Complete with Documentation & PPT).'
                    : 'Every commercial engagement is scoped transparently around your required features, integrations, and timeline.'}
                </p>
                <div className="mt-5 space-y-2.5">
                  <Button
                    to={`/contact?service=${encodeURIComponent(service.serviceType)}`}
                    className="w-full"
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                  >
                    Enquire Now
                  </Button>
                  {service.isAcademicPricing ? (
                    <Button to="/pricing" variant="outline" className="w-full">
                      Compare Academic Packages
                    </Button>
                  ) : null}
                </div>
              </div>

              <div className="rounded-3xl border border-[#DCE8F7] bg-[#F1F7FF]/60 p-6">
                <h2 className="text-base font-bold text-[#092B59]">
                  Related Services in Hyderabad
                </h2>
                <ul className="mt-3 space-y-2">
                  {otherServices.map((other) => (
                    <li key={other.slug}>
                      <Link
                        to={`/services/${other.slug}`}
                        className="flex items-center justify-between rounded-xl border border-[#DCE8F7] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#092B59] transition-colors hover:border-[#0759D1] hover:text-[#0759D1]"
                      >
                        <span>{other.h1}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <CTASection />
    </PageTransition>
  );
}

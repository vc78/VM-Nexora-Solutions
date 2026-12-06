import { ArrowRight } from 'lucide-react';
import { SERVICES } from '../data/services';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { findSeoRoute } from '../data/seoRoutes';
import { PageTransition, ScrollReveal, StaggerGrid } from '../components/animations/MotionPrimitives';
import { PageHeader } from '../components/sections/PageHeader';
import { ServiceCard } from '../components/cards/ServiceCard';
import { CTASection } from '../components/sections/CTASection';
import { Button } from '../components/common/Button';

export function ServicesPage() {
  const seo = findSeoRoute('/services');
  useDocumentMeta({
    title: seo?.title ?? 'IT Services in Hyderabad | Web, AI & Software Development',
    description:
      seo?.description ??
      'Explore all six service divisions at VM Nexora Solutions: Academic Project Development, Web & E-commerce, Mobile Apps, AI & Automation, Digital Marketing & Branding, and Custom Software.',
    canonicalPath: '/services',
    jsonLd: seo?.jsonLd,
  });

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Six Specialized Divisions"
        title="Technology Solutions Built for Students, Startups & Businesses"
        description="Explore our full suite of digital services—ranging from commercial e-commerce platforms, mobile applications, and AI/RAG workflows to structured final-year academic project engineering."
      />

      {/* Quick Anchor Jump Bar */}
      <section className="border-b border-[#DCE8F7] bg-white py-4">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 sm:px-6 lg:px-8">
          <span className="mr-2 text-xs font-bold uppercase tracking-wider text-[#60738D]">
            Jump to Division:
          </span>
          {SERVICES.map((service) => (
            <a
              key={service.id}
              href={`#${service.id}`}
              className="rounded-full border border-[#DCE8F7] bg-[#F1F7FF] px-3 py-1 text-xs font-semibold text-[#092B59] transition-colors hover:border-[#0759D1] hover:text-[#0759D1]"
            >
              {service.letter}. {service.title}
            </a>
          ))}
        </div>
      </section>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerGrid className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                defaultExpanded={index < 2}
              />
            ))}
          </StaggerGrid>

          {/* Pricing Strategy Clarification Banner */}
          <ScrollReveal className="mt-14">
            <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#DCE8F7] bg-[#F1F7FF]/75 p-7 sm:flex-row sm:items-center sm:p-9">
              <div className="max-w-2xl">
                <span className="inline-block rounded-full bg-white px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0759D1] ring-1 ring-[#DCE8F7]">
                  Transparent Pricing Model
                </span>
                <h2 className="mt-3 text-2xl font-bold text-[#092B59]">
                  Academic Packages vs. Custom Business Quotes
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#60738D]">
                  Fixed student packages (<strong>₹9,999/-</strong> and <strong>₹14,999/-</strong>) apply exclusively to <strong>Academic Project Development</strong>. Commercial websites, e-commerce platforms, mobile apps, AI chatbots, digital marketing, and custom software are scoped individually—request a custom quote based on your exact requirements.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <Button to="/pricing" variant="outline">
                  Academic Packages
                </Button>
                <Button
                  to="/contact"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Request a Custom Quote
                </Button>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CTASection
        title="Ready to Scope Your Project or Digital Product?"
        description="Share your requirements across any of our six service divisions for a clear technical plan and consultation."
      />
    </PageTransition>
  );
}

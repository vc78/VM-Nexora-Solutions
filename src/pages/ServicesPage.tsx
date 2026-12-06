import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  ChevronDown,
  Code2,
  GraduationCap,
  ShoppingBag,
  Smartphone,
  TrendingUp,
} from 'lucide-react';
import { SERVICES } from '../data/services';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { findSeoRoute } from '../data/seoRoutes';
import { PageTransition, ScrollReveal, StaggerGrid } from '../components/animations/MotionPrimitives';
import { PageHeader } from '../components/sections/PageHeader';
import { ServiceCard } from '../components/cards/ServiceCard';
import { CTASection } from '../components/sections/CTASection';
import { Button } from '../components/common/Button';
import { cn } from '../lib/utils';

const serviceIconMap = {
  'graduation-cap': GraduationCap,
  'shopping-bag': ShoppingBag,
  smartphone: Smartphone,
  bot: Bot,
  'trending-up': TrendingUp,
  code: Code2,
};

export function ServicesPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const itemRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const seo = findSeoRoute('/services');
  useDocumentMeta({
    title: seo?.title ?? 'IT Services in Hyderabad | Web, AI & Software Development',
    description:
      seo?.description ??
      'Explore all six service divisions at VM Nexora Solutions: Academic Project Development, Web & E-commerce, Mobile Apps, AI & Automation, Digital Marketing & Branding, and Custom Software.',
    canonicalPath: '/services',
    jsonLd: seo?.jsonLd,
  });

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash && SERVICES.some((s) => s.id === hash)) {
      setExpandedId(hash);
      window.setTimeout(() => {
        itemRefs.current[hash]?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 220);
    }
  }, []);

  const handleToggleMobile = (id: string) => {
    setExpandedId((prev) => {
      const next = prev === id ? null : id;
      if (next) {
        window.setTimeout(() => {
          itemRefs.current[next]?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 180);
      }
      return next;
    });
  };

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Six Specialized Divisions"
        title="Technology Solutions Built for Students, Startups & Businesses"
        description="Explore our full suite of digital services—ranging from commercial e-commerce platforms, mobile apps, and AI workflows to final-year academic project engineering."
      />

      {/* Desktop Anchor Jump Bar */}
      <section className="hidden border-b border-[#DCE8F7] bg-white py-4 md:block">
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

      <section className="py-8 sm:py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Mobile Single-Open Accordion View (< md) */}
          <div className="mb-3 flex items-center justify-between md:hidden">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0759D1]">
              Tap any service to expand details
            </p>
            <span className="text-[11px] font-medium text-[#60738D]">6 Divisions</span>
          </div>

          <div className="space-y-2.5 md:hidden">
            {SERVICES.map((service) => {
              const Icon = serviceIconMap[service.iconName];
              const isOpen = expandedId === service.id;

              return (
                <motion.div
                  key={service.id}
                  id={service.id}
                  ref={(node) => {
                    itemRefs.current[service.id] = node;
                  }}
                  layout
                  transition={{ duration: 0.25 }}
                  className={cn(
                    'overflow-hidden rounded-2xl border bg-white transition-colors',
                    isOpen
                      ? 'border-[#0759D1] shadow-card'
                      : 'border-[#DCE8F7] shadow-xs'
                  )}
                >
                  <button
                    type="button"
                    onClick={() => handleToggleMobile(service.id)}
                    aria-expanded={isOpen}
                    aria-controls={`mobile-service-panel-${service.id}`}
                    className="flex min-h-[64px] w-full items-center justify-between gap-3 px-4 py-3.5 text-left cursor-pointer"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={cn(
                          'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors',
                          isOpen
                            ? 'bg-[#0759D1] text-white'
                            : 'bg-[#F1F7FF] text-[#0759D1]'
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <h2 className="truncate text-sm font-bold text-[#092B59]">
                          {service.title}
                        </h2>
                        <p className="mt-0.5 line-clamp-1 text-xs text-[#60738D]">
                          {service.tagline}
                        </p>
                      </div>
                    </div>

                    <ChevronDown
                      className={cn(
                        'h-4 w-4 shrink-0 text-[#0759D1] transition-transform duration-200',
                        isOpen ? 'rotate-180' : ''
                      )}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={`mobile-service-panel-${service.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.26, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div className="space-y-3.5 border-t border-[#DCE8F7] bg-[#F1F7FF]/45 px-4 pt-3.5 pb-4">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#2684FF]">
                              Division {service.letter}
                            </span>
                            <span className="rounded-full border border-[#DCE8F7] bg-white px-2.5 py-0.5 text-[11px] font-semibold text-[#0759D1]">
                              {service.pricingDisplay}
                            </span>
                          </div>

                          <p className="text-sm leading-relaxed text-[#102A50]">
                            {service.description}
                          </p>

                          <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-[#092B59]">
                              Key Deliverables &amp; Features
                            </p>
                            <ul className="mt-2 space-y-1.5">
                              {service.deliverables.map((item) => (
                                <li key={item} className="flex items-start gap-2 text-xs text-[#102A50]">
                                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0759D1]" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {service.technologies.length > 0 ? (
                            <div className="flex flex-wrap gap-1.5">
                              {service.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-md border border-[#DCE8F7] bg-white px-2 py-0.5 text-[11px] font-semibold text-[#092B59]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          ) : null}

                          <div className="grid grid-cols-1 gap-2 pt-1 min-[380px]:grid-cols-2">
                            <Button
                              to={`/contact?service=${encodeURIComponent(service.title)}`}
                              size="md"
                              className="w-full"
                              rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                            >
                              {service.isAcademicPricing ? 'Enquire Now' : 'Request Quote'}
                            </Button>
                            <Button
                              to={`/services/${service.slug}`}
                              variant="outline"
                              size="md"
                              className="w-full bg-white"
                            >
                              Learn More
                            </Button>
                          </div>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Desktop & Tablet Rich Card Grid (md+) */}
          <StaggerGrid className="hidden gap-7 md:grid md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, index) => (
              <div key={service.id} id={`${service.id}-desktop`} className="h-full">
                <ServiceCard
                  service={service}
                  defaultExpanded={index < 2}
                />
              </div>
            ))}
          </StaggerGrid>

          {/* Pricing Strategy Clarification Banner */}
          <ScrollReveal className="mt-8 sm:mt-14">
            <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#DCE8F7] bg-[#F1F7FF]/75 p-5 sm:flex-row sm:items-center sm:gap-6 sm:rounded-3xl sm:p-9">
              <div className="max-w-2xl">
                <span className="inline-block rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0759D1] ring-1 ring-[#DCE8F7] sm:text-xs">
                  Transparent Pricing Model
                </span>
                <h2 className="mt-2.5 text-lg font-bold text-[#092B59] sm:mt-3 sm:text-2xl">
                  Academic Packages vs. Custom Business Quotes
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#60738D] sm:mt-2 sm:text-sm">
                  Fixed student packages (<strong>₹9,999/-</strong> and <strong>₹14,999/-</strong>) apply exclusively to <strong>Academic Project Development</strong>. Commercial websites, e-commerce platforms, mobile apps, AI chatbots, digital marketing, and custom software are quoted individually.
                </p>
              </div>
              <div className="flex w-full shrink-0 flex-col gap-2.5 min-[380px]:flex-row sm:w-auto sm:gap-3">
                <Button to="/pricing" variant="outline" className="w-full sm:w-auto">
                  Academic Packages
                </Button>
                <Button
                  to="/contact"
                  className="w-full sm:w-auto"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Request Custom Quote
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

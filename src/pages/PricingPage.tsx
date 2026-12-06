import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Clock, GraduationCap, Minus, PhoneCall, ShieldCheck } from 'lucide-react';
import { PRICING_ASSURANCES, PRICING_PACKAGES } from '../data/pricing';
import { SERVICES } from '../data/services';
import { CONTACTS } from '../data/site';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { findSeoRoute } from '../data/seoRoutes';
import { PageTransition, ScrollReveal, StaggerGrid } from '../components/animations/MotionPrimitives';
import { PageHeader } from '../components/sections/PageHeader';
import { PricingCard } from '../components/cards/PricingCard';
import { CTASection } from '../components/sections/CTASection';
import { Button } from '../components/common/Button';

const assuranceIcons = [ShieldCheck, Clock, PhoneCall];

export function PricingPage() {
  const [compareView, setCompareView] = useState<'academic' | 'commercial'>('academic');
  const seo = findSeoRoute('/pricing');
  useDocumentMeta({
    title: seo?.title ?? 'Pricing & Academic Project Packages | VM Nexora Solutions',
    description:
      seo?.description ??
      'Fixed Academic Project Development packages (₹9,999/- and ₹14,999/-) and custom-quoted commercial solutions for web, e-commerce, mobile apps, AI, and digital marketing.',
    canonicalPath: '/pricing',
    jsonLd: seo?.jsonLd,
  });

  const commercialServices = SERVICES.filter((s) => !s.isAcademicPricing);

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Pricing & Custom Quotes"
        title="Academic Project Packages & Custom Business Quotes"
        description="Fixed packages apply exclusively to Academic Project Development. Commercial websites, e-commerce platforms, mobile applications, AI chatbots, digital marketing, and custom software are quoted to your exact scope."
      />

      {/* Exclusive Academic Project Packages */}
      <section className="py-8 sm:py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE8F7] bg-[#F1F7FF] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0759D1] sm:px-3.5 sm:text-xs">
              <GraduationCap className="h-3.5 w-3.5" />
              <span>Academic Project Development Only</span>
            </span>
            <h2 className="mt-2.5 text-[clamp(1.35rem,5.5vw,1.875rem)] font-bold text-[#092B59] sm:mt-3">
              Final-Year Academic Project Packages
            </h2>
            <p className="mt-1.5 text-xs text-[#60738D] sm:mt-2 sm:text-base">
              The ₹9,999/- and ₹14,999/- packages below are dedicated exclusively to B.Tech, M.Tech, MCA, and academic student projects.
            </p>
          </ScrollReveal>

          <StaggerGrid className="mx-auto mt-6 grid max-w-5xl grid-cols-1 gap-4 sm:mt-10 sm:gap-8 md:grid-cols-2">
            {PRICING_PACKAGES.map((pkg) => (
              <PricingCard key={pkg.id} pkg={pkg} />
            ))}
          </StaggerGrid>

          {/* Animated Feature Comparison Toggle */}
          <ScrollReveal className="mx-auto mt-8 max-w-5xl sm:mt-12">
            <div className="rounded-2xl border border-[#DCE8F7] bg-white p-4 shadow-card sm:rounded-3xl sm:p-8">
              <div className="flex flex-col justify-between gap-4 border-b border-[#DCE8F7] pb-5 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-xl font-bold text-[#092B59]">
                    Compare Included Deliverables
                  </h3>
                  <p className="mt-1 text-xs text-[#60738D]">
                    Switch views to compare Academic Packages vs. Commercial Custom Quotes.
                  </p>
                </div>

                <div className="inline-flex rounded-full border border-[#DCE8F7] bg-[#F1F7FF] p-1">
                  {(['academic', 'commercial'] as const).map((tab) => {
                    const active = compareView === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setCompareView(tab)}
                        className={`relative rounded-full px-4 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                          active ? 'text-white' : 'text-[#092B59]'
                        }`}
                      >
                        {active ? (
                          <motion.span
                            layoutId="pricing-compare-pill"
                            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                            className="absolute inset-0 rounded-full bg-[#0759D1]"
                            aria-hidden="true"
                          />
                        ) : null}
                        <span className="relative z-10">
                          {tab === 'academic' ? 'Academic Packages' : 'Custom Business Quotes'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait">
                {compareView === 'academic' ? (
                  <motion.div
                    key="academic"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="mt-5 overflow-x-auto"
                  >
                    <table className="w-full min-w-[460px] text-left text-sm">
                      <thead>
                        <tr className="border-b border-[#DCE8F7] text-xs font-bold uppercase text-[#60738D]">
                          <th className="py-3 pr-4">Deliverable</th>
                          <th className="py-3 px-4 text-[#092B59]">Package 01 (₹9,999/-)</th>
                          <th className="py-3 pl-4 text-[#0759D1]">Package 02 (₹14,999/-)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#DCE8F7]/60 text-xs sm:text-sm">
                        {[
                          ['Complete Project Setup & End-to-End Code', true, true],
                          ['GitHub Repository & Deployment Support', true, true],
                          ['College-Preferred / IEEE Format Documentation', false, true],
                          ['Professional Project PPT Slides', false, true],
                          ['Extended Technical Explanation & Support', false, true],
                        ].map(([label, p1, p2]) => (
                          <tr key={String(label)}>
                            <td className="py-3 pr-4 font-medium text-[#102A50]">{label}</td>
                            <td className="py-3 px-4">
                              {p1 ? (
                                <CheckCircle2 className="h-4 w-4 text-[#0759D1]" />
                              ) : (
                                <Minus className="h-4 w-4 text-[#60738D]/50" />
                              )}
                            </td>
                            <td className="py-3 pl-4">
                              {p2 ? (
                                <CheckCircle2 className="h-4 w-4 text-[#0759D1]" />
                              ) : (
                                <Minus className="h-4 w-4 text-[#60738D]/50" />
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </motion.div>
                ) : (
                  <motion.div
                    key="commercial"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22 }}
                    className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2"
                  >
                    {[
                      'Web & E-commerce Storefronts — Scoped by pages, payment & inventory needs',
                      'Mobile Apps (Android / Cross-Platform) — Scoped by screens & API integrations',
                      'AI Chatbots & RAG Assistants — Scoped by document volume & workflow automation',
                      'Digital Marketing & Custom CRM/ERP — Scoped by campaign or operational complexity',
                    ].map((line) => (
                      <div
                        key={line}
                        className="flex items-start gap-2.5 rounded-xl border border-[#DCE8F7] bg-[#F1F7FF]/55 p-3.5 text-xs font-medium text-[#102A50] sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0759D1]" />
                        <span>{line}</span>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </ScrollReveal>

          {/* Key Commitments */}
          <ScrollReveal className="mx-auto mt-12 max-w-5xl">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {PRICING_ASSURANCES.map((item, idx) => {
                const Icon = assuranceIcons[idx] ?? CheckCircle2;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-[#DCE8F7] bg-[#F1F7FF]/65 p-6 shadow-sm"
                  >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#0759D1] ring-1 ring-[#DCE8F7]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-[#092B59]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#60738D]">
                      {item.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Commercial & Custom Quote Services */}
      <section className="border-t border-[#DCE8F7] bg-[#F1F7FF]/50 py-8 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full border border-[#DCE8F7] bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0759D1] sm:px-3.5 sm:text-xs">
              Business, Startup &amp; Enterprise Solutions
            </span>
            <h2 className="mt-2.5 text-[clamp(1.35rem,5.5vw,1.875rem)] font-bold text-[#092B59] sm:mt-3">
              Custom-Quoted Digital Solutions
            </h2>
            <p className="mt-1.5 text-xs text-[#60738D] sm:mt-2 sm:text-base">
              Every commercial build varies by feature depth, integrations, and scale—request a tailored quote after a free consultation.
            </p>
          </ScrollReveal>

          <div className="mx-auto mt-6 grid max-w-6xl grid-cols-1 gap-3 sm:mt-10 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {commercialServices.map((service) => (
              <div
                key={service.id}
                className="flex flex-col justify-between rounded-2xl border border-[#DCE8F7] bg-white p-4 shadow-card sm:p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold text-[#2684FF] sm:text-xs">
                      DIVISION {service.letter}
                    </span>
                    <span className="rounded-md border border-[#DCE8F7] bg-[#F1F7FF] px-2 py-0.5 text-[11px] font-bold text-[#0759D1]">
                      Custom Quote
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-base font-bold text-[#092B59] sm:mt-2 sm:text-lg">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#60738D] sm:mt-2 sm:line-clamp-none sm:text-sm">
                    {service.description}
                  </p>
                </div>

                <div className="mt-3.5 border-t border-[#DCE8F7] pt-3 sm:mt-6 sm:pt-4">
                  <Button
                    to={`/contact?service=${encodeURIComponent(service.title)}`}
                    variant="outline"
                    size="sm"
                    className="w-full"
                    rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                  >
                    Request a Custom Quote
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <ScrollReveal className="mx-auto mt-10 max-w-5xl">
            <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#DCE8F7] bg-white p-6 shadow-card sm:flex-row sm:items-center sm:p-7">
              <div>
                <h3 className="text-lg font-bold text-[#092B59]">
                  Discuss Your Scope Directly With Our Team
                </h3>
                <p className="mt-1 text-sm text-[#60738D]">
                  Speak directly with {CONTACTS[0].name} ({CONTACTS[0].phone}) or {CONTACTS[1].name} ({CONTACTS[1].phone}) to clarify academic packages or request a custom business estimate.
                </p>
              </div>
              <Button to="/contact" variant="primary" className="shrink-0">
                Get a Free Consultation
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <CTASection />
    </PageTransition>
  );
}

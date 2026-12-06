import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Layers,
  Target,
} from 'lucide-react';
import { COMPANY_INFO, WHY_CHOOSE_ITEMS } from '../data/site';
import { SERVICES } from '../data/services';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { findSeoRoute } from '../data/seoRoutes';
import { usePointerCapability } from '../hooks/usePointerCapability';
import { InteractiveParticleGlobe } from '../components/effects/InteractiveParticleGlobe';
import { TimelineSection } from '../components/sections/TimelineSection';
import {
  PageTransition,
  ScrollReveal,
  StaggerGrid,
  fadeUpVariants,
} from '../components/animations/MotionPrimitives';
import { PageHeader } from '../components/sections/PageHeader';
import { CTASection } from '../components/sections/CTASection';
import { Button } from '../components/common/Button';

export function AboutPage() {
  const { prefersReducedMotion } = usePointerCapability();
  const seo = findSeoRoute('/about');

  useDocumentMeta({
    title: seo?.title ?? 'About VM Nexora Solutions | Hyderabad',
    description:
      seo?.description ??
      'Learn about VM Nexora Solutions in Hyderabad—a technology solutions company delivering digital products, software development, AI-powered solutions, e-commerce platforms, mobile apps, digital marketing, and academic project engineering.',
    canonicalPath: '/about',
    jsonLd: seo?.jsonLd,
  });

  return (
    <PageTransition>
      <div className="relative overflow-hidden">
        {/* Floating Geometric Shapes */}
        {!prefersReducedMotion ? (
          <>
            <motion.div
              animate={{ y: [0, -14, 0], rotate: [0, 8, 0] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute top-28 right-8 z-0 hidden h-20 w-20 rounded-2xl border border-[#2684FF]/30 bg-[#F1F7FF]/60 lg:block"
              aria-hidden="true"
            />
            <motion.div
              animate={{ y: [0, 12, 0], rotate: [0, -10, 0] }}
              transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute top-72 left-6 z-0 hidden h-14 w-14 rounded-full border border-[#0759D1]/25 bg-[#2684FF]/10 lg:block"
              aria-hidden="true"
            />
          </>
        ) : null}

        <PageHeader
          eyebrow="About VM Nexora Solutions"
          title={COMPANY_INFO.tagline}
          description={COMPANY_INFO.supportingStatement}
        />

        {/* Interactive Particle Globe + Positioning */}
        <section className="relative z-10 py-14 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <ScrollReveal>
                  <span className="inline-flex items-center gap-2 rounded-lg bg-[#F1F7FF] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0759D1]">
                    <Target className="h-4 w-4" />
                    Who We Are
                  </span>
                  <h2 className="mt-4 text-2xl font-bold text-[#092B59] sm:text-3xl">
                    A Multi-Disciplinary Technology Company in Hyderabad
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#60738D]">
                    {COMPANY_INFO.positioning}
                  </p>
                  <p className="mt-3 text-base leading-relaxed text-[#60738D]">
                    Whether we are building a fashion e-commerce platform, a business showcase website, an AI-powered RAG workflow, or guiding final-year students through their academic project delivery, we focus on clean engineering and measurable usefulness.
                  </p>
                </ScrollReveal>
              </div>

              <div className="lg:col-span-6">
                <InteractiveParticleGlobe />
              </div>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
              <ScrollReveal>
                <div className="h-full rounded-3xl border border-[#DCE8F7] bg-white p-7 shadow-card sm:p-9">
                  <span className="inline-flex items-center gap-2 rounded-lg bg-[#F1F7FF] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0759D1]">
                    <Compass className="h-4 w-4" />
                    Our Engineering Approach
                  </span>
                  <h3 className="mt-4 text-2xl font-bold text-[#092B59]">
                    Practical Architecture, Responsive UI &amp; Direct Collaboration
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#60738D]">
                    Every engagement begins with understanding your real goals—your customers, workflows, or college submission requirements. We design intuitive interfaces, integrate reliable APIs and databases, deploy cleanly, and stay accessible for walkthroughs and support.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.08}>
                <div className="h-full rounded-3xl border border-[#DCE8F7] bg-[#F1F7FF]/55 p-7 shadow-card sm:p-9">
                  <span className="inline-flex items-center gap-2 rounded-lg bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#0759D1] ring-1 ring-[#DCE8F7]">
                    <Layers className="h-4 w-4" />
                    Client &amp; Student Delivery Focus
                  </span>
                  <h3 className="mt-4 text-2xl font-bold text-[#092B59]">
                    Transparent Scope From Idea to Production
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#60738D]">
                    We keep fixed packages transparent under Academic Project Development while offering custom scoped proposals for commercial websites, e-commerce stores, mobile applications, AI chatbots, and custom business software.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Animated Company Delivery Timeline */}
        <section className="border-y border-[#DCE8F7] bg-[#F1F7FF]/35 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="mx-auto max-w-2xl text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0759D1]">
                How We Work Together
              </span>
              <h2 className="mt-2 text-3xl font-bold text-[#092B59]">
                Our Five-Stage Delivery Timeline
              </h2>
              <p className="mt-2 text-sm text-[#60738D] sm:text-base">
                Every engagement follows clear engineering milestones from requirement discovery to handover.
              </p>
            </ScrollReveal>

            <div className="mt-12">
              <TimelineSection />
            </div>
          </div>
        </section>

        {/* Six Service Divisions */}
        <section className="border-b border-[#DCE8F7] bg-[#F1F7FF]/40 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0759D1]">
                  <Layers className="h-3.5 w-3.5" />
                  <span>Six Service Divisions</span>
                </span>
                <h2 className="mt-2 text-3xl font-bold text-[#092B59]">
                  What VM Nexora Solutions Delivers
                </h2>
              </div>
              <Button
                to="/services"
                variant="outline"
                rightIcon={<ArrowRight className="h-4 w-4" />}
                className="self-start md:self-auto"
              >
                Explore Detailed Services
              </Button>
            </ScrollReveal>

            <StaggerGrid className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((service) => (
                <motion.div
                  key={service.id}
                  variants={fadeUpVariants}
                  className="rounded-2xl border border-[#DCE8F7] bg-white p-6 shadow-sm"
                >
                  <span className="font-mono text-xs font-bold text-[#2684FF]">
                    DIVISION {service.letter}
                  </span>
                  <h3 className="mt-2 text-lg font-bold text-[#092B59]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#60738D]">
                    {service.description}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-[#0759D1]">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>{service.pricingDisplay}</span>
                  </div>
                </motion.div>
              ))}
            </StaggerGrid>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0759D1]">
                Why Choose Us
              </span>
              <h2 className="mt-2 text-3xl font-bold text-[#092B59]">
                Why Choose VM Nexora Solutions
              </h2>
              <p className="mt-3 text-base text-[#60738D]">
                Built for startups, growing businesses, and academic teams seeking dependable execution in Hyderabad.
              </p>
            </ScrollReveal>

            <StaggerGrid className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <motion.div
                  key={item.title}
                  variants={fadeUpVariants}
                  whileHover={{ y: -4 }}
                  className="flex gap-4 rounded-2xl border border-[#DCE8F7] bg-white p-6 shadow-card transition-all hover:border-[#2684FF]"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F1F7FF] text-[#0759D1]">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#092B59]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#60738D]">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </StaggerGrid>
          </div>
        </section>

        <CTASection />
      </div>
    </PageTransition>
  );
}

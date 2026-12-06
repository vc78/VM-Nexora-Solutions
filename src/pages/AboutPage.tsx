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
import { HOW_IT_WORKS_STEPS } from '../data/timeline';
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

        {/* Interactive Particle Globe (Desktop/Tablet) + Compact Intro */}
        <section className="relative z-10 py-8 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-6">
                <ScrollReveal>
                  <span className="inline-flex items-center gap-2 rounded-lg bg-[#F1F7FF] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0759D1] sm:py-1.5 sm:text-xs">
                    <Target className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    Who We Are
                  </span>
                  <h2 className="mt-3 text-[clamp(1.35rem,5.5vw,1.875rem)] font-bold text-[#092B59] sm:mt-4">
                    A Multi-Disciplinary Technology Company in Hyderabad
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#60738D] sm:mt-3 sm:text-base">
                    {COMPANY_INFO.positioning}
                  </p>
                  <p className="mt-2 hidden text-base leading-relaxed text-[#60738D] sm:mt-3 sm:block">
                    Whether we are building a fashion e-commerce platform, a business showcase website, an AI-powered RAG workflow, or guiding final-year students through their academic project delivery, we focus on clean engineering and measurable usefulness.
                  </p>
                </ScrollReveal>
              </div>

              <div className="hidden md:block lg:col-span-6">
                <InteractiveParticleGlobe />
              </div>
            </div>

            {/* Mission & Vision / Engineering & Delivery in Two Compact Cards */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-8 lg:grid-cols-2">
              <ScrollReveal>
                <div className="h-full rounded-2xl border border-[#DCE8F7] bg-white p-4 shadow-card sm:rounded-3xl sm:p-8">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F1F7FF] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0759D1] sm:px-3 sm:py-1.5 sm:text-xs">
                    <Compass className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    Mission &amp; Approach
                  </span>
                  <h3 className="mt-3 text-base font-bold text-[#092B59] sm:mt-4 sm:text-2xl">
                    Practical Architecture &amp; Direct Collaboration
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#60738D] sm:mt-3 sm:text-base">
                    We align every build with real customer workflows or academic guidelines—designing intuitive interfaces, clean APIs, and reliable cloud deployments.
                  </p>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.05}>
                <div className="h-full rounded-2xl border border-[#DCE8F7] bg-[#F1F7FF]/55 p-4 shadow-card sm:rounded-3xl sm:p-8">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0759D1] ring-1 ring-[#DCE8F7] sm:px-3 sm:py-1.5 sm:text-xs">
                    <Layers className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    Vision &amp; Scope
                  </span>
                  <h3 className="mt-3 text-base font-bold text-[#092B59] sm:mt-4 sm:text-2xl">
                    Transparent Scope From Idea to Launch
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#60738D] sm:mt-3 sm:text-base">
                    Fixed student packages apply exclusively under Academic Project Development while businesses receive custom proposals tailored to exact requirements.
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </section>

        {/* Development Process (Compact Steps on Mobile + Timeline on sm+) */}
        <section className="border-y border-[#DCE8F7] bg-[#F1F7FF]/35 py-8 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="mx-auto max-w-2xl text-center">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0759D1] sm:text-xs">
                How We Work Together
              </span>
              <h2 className="mt-1.5 text-[clamp(1.35rem,5.5vw,1.875rem)] font-bold text-[#092B59] sm:mt-2">
                Our Five-Stage Delivery Process
              </h2>
            </ScrollReveal>

            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:hidden">
              {HOW_IT_WORKS_STEPS.map((stage) => (
                <div
                  key={stage.step}
                  className="flex items-center gap-3 rounded-xl border border-[#DCE8F7] bg-white px-3.5 py-2.5 shadow-xs"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#0759D1] font-mono text-xs font-bold text-white">
                    {stage.step}
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#092B59]">{stage.title}</p>
                    <p className="truncate text-[11px] text-[#60738D]">{stage.summary}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 hidden sm:block">
              <TimelineSection />
            </div>
          </div>
        </section>

        {/* Six Service Divisions Summary */}
        <section className="border-b border-[#DCE8F7] bg-[#F1F7FF]/40 py-8 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0759D1] sm:text-xs">
                  <Layers className="h-3.5 w-3.5" />
                  <span>Six Service Divisions</span>
                </span>
                <h2 className="mt-1.5 text-[clamp(1.35rem,5.5vw,1.875rem)] font-bold text-[#092B59] sm:mt-2">
                  What VM Nexora Solutions Delivers
                </h2>
              </div>
              <Button
                to="/services"
                variant="outline"
                rightIcon={<ArrowRight className="h-4 w-4" />}
                className="w-full sm:w-auto"
              >
                Explore Detailed Services
              </Button>
            </ScrollReveal>

            <StaggerGrid className="mt-5 grid grid-cols-1 gap-3 sm:mt-10 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
              {SERVICES.map((service) => (
                <motion.div
                  key={service.id}
                  variants={fadeUpVariants}
                  className="rounded-2xl border border-[#DCE8F7] bg-white p-4 shadow-sm sm:p-6"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold text-[#2684FF] sm:text-xs">
                      DIVISION {service.letter}
                    </span>
                    <span className="text-[11px] font-semibold text-[#0759D1]">
                      {service.pricingDisplay}
                    </span>
                  </div>
                  <h3 className="mt-1.5 text-base font-bold text-[#092B59] sm:mt-2 sm:text-lg">
                    {service.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#60738D] sm:mt-2 sm:line-clamp-none sm:text-sm">
                    {service.description}
                  </p>
                </motion.div>
              ))}
            </StaggerGrid>
          </div>
        </section>

        {/* Core Values / Why Choose Us */}
        <section className="py-8 sm:py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ScrollReveal className="max-w-2xl">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#0759D1] sm:text-xs">
                Core Values &amp; Strengths
              </span>
              <h2 className="mt-1.5 text-[clamp(1.35rem,5.5vw,1.875rem)] font-bold text-[#092B59] sm:mt-2">
                Why Choose VM Nexora Solutions
              </h2>
            </ScrollReveal>

            <StaggerGrid className="mt-5 grid grid-cols-1 gap-3 sm:mt-10 sm:gap-6 md:grid-cols-2">
              {WHY_CHOOSE_ITEMS.map((item) => (
                <motion.div
                  key={item.title}
                  variants={fadeUpVariants}
                  whileHover={{ y: -3 }}
                  className="flex gap-3 rounded-2xl border border-[#DCE8F7] bg-white p-4 shadow-card transition-all hover:border-[#2684FF] sm:gap-4 sm:p-6"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F1F7FF] text-[#0759D1] sm:h-11 sm:w-11">
                    <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-[#092B59] sm:text-lg">{item.title}</h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#60738D] sm:mt-2 sm:line-clamp-none sm:text-sm">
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

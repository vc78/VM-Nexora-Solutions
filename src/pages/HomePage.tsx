import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  ChevronRight,
  Code2,
  GraduationCap,
  MapPin,
  MessageCircle,
  Phone,
  ShoppingBag,
  Smartphone,
  TrendingUp,
} from 'lucide-react';
import { SERVICES } from '../data/services';
import { REAL_PORTFOLIO_PROJECTS } from '../data/projects';
import { INDUSTRIES } from '../data/industries';
import { COMPANY_INFO, CONTACTS, WHY_CHOOSE_ITEMS } from '../data/site';
import { HOW_IT_WORKS_STEPS } from '../data/timeline';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { findSeoRoute } from '../data/seoRoutes';
import type { ProjectItem } from '../types';
import {
  PageTransition,
  ScrollReveal,
  StaggerGrid,
  fadeUpVariants,
} from '../components/animations/MotionPrimitives';
import { HeroSection } from '../components/sections/HeroSection';
import { VisionMissionOrbitalSection } from '../components/sections/VisionMissionOrbitalSection';
import { TechnologyJourneySection } from '../components/sections/TechnologyJourneySection';
import { SectionHeading } from '../components/common/SectionHeading';
import { PortfolioCarousel } from '../components/sections/PortfolioCarousel';
import { ProjectCard } from '../components/cards/ProjectCard';
import { ProjectModal } from '../components/sections/ProjectModal';
import { IndustryCard } from '../components/cards/IndustryCard';
import { TimelineSection } from '../components/sections/TimelineSection';
import { CTASection } from '../components/sections/CTASection';
import { Button } from '../components/common/Button';

const serviceOverviewIcons = {
  'graduation-cap': GraduationCap,
  'shopping-bag': ShoppingBag,
  smartphone: Smartphone,
  bot: Bot,
  'trending-up': TrendingUp,
  code: Code2,
};

export function HomePage() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const homeSeo = findSeoRoute('/');
  useDocumentMeta({
    title: homeSeo?.title ?? 'VM Nexora Solutions | IT Services & Digital Solutions Hyderabad',
    description:
      homeSeo?.description ??
      'VM Nexora Solutions helps students, startups and businesses transform ideas into modern websites, e-commerce platforms, mobile applications, AI-powered digital solutions, and academic projects.',
    canonicalPath: '/',
    jsonLd: homeSeo?.jsonLd,
  });

  return (
    <PageTransition>
      {/* 1. Hero Section + 3 Service Highlights on Mobile */}
      <HeroSection />

      {/* 1B. Custom Interactive Section 01: Vision & Mission Orbital Experience */}
      <VisionMissionOrbitalSection />

      {/* 1C. Custom Interactive Section 02: Technology Journey & Marquee */}
      <TechnologyJourneySection />

      {/* 2. Brief Service Overview with Direct Links to Services */}
      <section className="py-10 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading
              align="left"
              eyebrow="Our Six Service Divisions"
              title="End-to-End Digital Solutions"
              description="Brief overview of our core divisions—tap any service to explore full features and scope."
            />
            <Button
              to="/services"
              variant="outline"
              rightIcon={<ArrowRight className="h-4 w-4" />}
              className="w-full shrink-0 sm:w-auto"
            >
              Explore All 6 Services
            </Button>
          </div>

          <StaggerGrid className="mt-6 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {SERVICES.map((service) => {
              const Icon = serviceOverviewIcons[service.iconName];
              return (
                <motion.div key={service.id} variants={fadeUpVariants}>
                  <Link
                    to={`/services/${service.slug}`}
                    className="group flex h-full items-center justify-between gap-3.5 rounded-2xl border border-[#DCE8F7] bg-white p-4 shadow-card transition-all duration-200 hover:border-[#0759D1] hover:shadow-card-hover sm:flex-col sm:items-start sm:p-6"
                  >
                    <div className="flex min-w-0 items-center gap-3 sm:w-full sm:items-start sm:justify-between">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F1F7FF] text-[#0759D1] transition-colors group-hover:bg-[#0759D1] group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0 sm:hidden">
                        <h3 className="truncate text-sm font-bold text-[#092B59] group-hover:text-[#0759D1]">
                          {service.title}
                        </h3>
                        <p className="mt-0.5 line-clamp-1 text-xs text-[#60738D]">
                          {service.tagline}
                        </p>
                      </div>
                      <span className="hidden rounded-full border border-[#DCE8F7] bg-[#F1F7FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#0759D1] sm:inline-block">
                        {service.pricingDisplay}
                      </span>
                    </div>

                    <div className="hidden w-full sm:mt-4 sm:block">
                      <h3 className="text-lg font-bold text-[#092B59] group-hover:text-[#0759D1]">
                        {service.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-[#60738D]">
                        {service.tagline}
                      </p>
                      <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#0759D1]">
                        <span>View Service</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </div>

                    <ChevronRight className="h-4 w-4 shrink-0 text-[#60738D] transition-transform group-hover:translate-x-0.5 group-hover:text-[#0759D1] sm:hidden" />
                  </Link>
                </motion.div>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. Featured Projects (Compact Cards on Mobile + Carousel/Grid on Desktop) */}
      <section className="border-y border-[#DCE8F7] bg-[#F1F7FF]/55 py-10 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionHeading
              align="left"
              eyebrow="Our Work — Live Portfolio"
              title="Real Deployed Digital Platforms"
              description="Explore live applications engineered across e-commerce, business showcases, technology branding, and AI-powered construction."
            />
            <Button
              to="/our-work"
              variant="primary"
              rightIcon={<ArrowRight className="h-4 w-4" />}
              className="w-full shrink-0 sm:w-auto"
            >
              View Full Portfolio
            </Button>
          </div>

          {/* Carousel on Desktop/Tablet only to prevent mobile duplicate height */}
          <div className="mt-10 hidden md:block">
            <PortfolioCarousel
              projects={REAL_PORTFOLIO_PROJECTS}
              onSelect={setSelectedProject}
            />
          </div>

          {/* Featured Cards Grid */}
          <div className="mt-6 grid grid-cols-1 gap-3.5 sm:mt-10 sm:gap-6 md:grid-cols-2">
            {REAL_PORTFOLIO_PROJECTS.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onSelect={setSelectedProject}
                size="featured"
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Industries & Short Why Choose Us */}
      <section className="py-10 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Choose VM Nexora Solutions"
            title="Engineering Clarity & Direct Collaboration"
            description="Focused execution tailored for students, startups, and growing businesses across Hyderabad and beyond."
          />

          <StaggerGrid className="mt-6 grid grid-cols-1 gap-3 sm:mt-10 md:grid-cols-2 sm:gap-5">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUpVariants}
                whileHover={{ y: -3 }}
                className="flex items-start gap-3 rounded-2xl border border-[#DCE8F7] bg-white p-4 shadow-card transition-all hover:border-[#2684FF] sm:gap-4 sm:p-6"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F1F7FF] text-[#0759D1] sm:h-10 sm:w-10">
                  <CheckCircle2 className="h-4 w-4 sm:h-5 sm:w-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-[#092B59] sm:text-lg">{item.title}</h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#60738D] sm:mt-2 sm:line-clamp-none sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </StaggerGrid>

          {/* Compact Industries Strip on Mobile, Grid on Desktop */}
          <div className="mt-8 border-t border-[#DCE8F7] pt-8 sm:mt-14 sm:pt-14">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0759D1] sm:text-xs">
                  Industries We Serve
                </span>
                <h2 className="mt-1 text-xl font-bold text-[#092B59] sm:text-2xl">
                  Built for Diverse Domains
                </h2>
              </div>
              <Link
                to="/industries"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0759D1] hover:underline sm:text-sm"
              >
                <span>Explore All Industries</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            {/* Mobile Compact Industry Pills */}
            <div className="mt-4 flex flex-wrap gap-2 md:hidden">
              {INDUSTRIES.map((ind) => (
                <Link
                  key={ind.id}
                  to="/industries"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE8F7] bg-[#F1F7FF] px-3 py-1.5 text-xs font-semibold text-[#092B59]"
                >
                  {ind.name}
                </Link>
              ))}
            </div>

            {/* Desktop/Tablet Rich Industry Cards */}
            <div className="mt-8 hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-3">
              {INDUSTRIES.map((industry) => (
                <IndustryCard key={industry.id} industry={industry} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Development Process (Compact Steps on Mobile, Interactive Timeline on sm+) */}
      <section className="border-t border-[#DCE8F7] bg-[#F1F7FF]/40 py-8 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Delivery Process"
            title="From Discovery to Handover"
            description="A transparent five-stage workflow built for predictable delivery."
          />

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

      {/* 6. Compact CTA */}
      <CTASection />

      {/* 7. Direct Contact Strip */}
      <section className="border-t border-[#DCE8F7] bg-[#F1F7FF]/55 py-8 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center lg:gap-6">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#0759D1] sm:text-xs">
                <MapPin className="h-3.5 w-3.5" />
                <span>{COMPANY_INFO.locationFull}</span>
              </div>
              <h2 className="mt-1.5 text-xl font-bold text-[#092B59] sm:text-2xl">
                Connect Directly With Our Team
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:w-[540px]">
              {CONTACTS.map((person) => (
                <div
                  key={person.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-[#DCE8F7] bg-white px-3.5 py-2.5 shadow-sm sm:rounded-2xl sm:px-4 sm:py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[#092B59]">{person.name}</p>
                    <a
                      href={`tel:+91${person.phone}`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#60738D] hover:text-[#0759D1]"
                    >
                      <Phone className="h-3 w-3 text-[#0759D1]" />
                      {person.phone}
                    </a>
                  </div>
                  <a
                    href={person.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] shrink-0 items-center gap-1.5 rounded-lg bg-[#0759D1] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#092B59]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </PageTransition>
  );
}

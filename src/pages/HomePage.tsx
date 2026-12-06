import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { SERVICES } from '../data/services';
import { REAL_PORTFOLIO_PROJECTS } from '../data/projects';
import { INDUSTRIES } from '../data/industries';
import { COMPANY_INFO, CONTACTS, WHY_CHOOSE_ITEMS } from '../data/site';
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
import { SectionHeading } from '../components/common/SectionHeading';
import { ServiceCard } from '../components/cards/ServiceCard';
import { PortfolioCarousel } from '../components/sections/PortfolioCarousel';
import { ProjectCard } from '../components/cards/ProjectCard';
import { ProjectModal } from '../components/sections/ProjectModal';
import { IndustryCard } from '../components/cards/IndustryCard';
import { TimelineSection } from '../components/sections/TimelineSection';
import { CTASection } from '../components/sections/CTASection';
import { Button } from '../components/common/Button';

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
      {/* 2 & 3. Hero Section + Technology & Service Highlights */}
      <HeroSection />

      {/* 4. Services Overview (6 Divisions) */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              align="left"
              eyebrow="Our Six Service Divisions"
              title="End-to-End Digital Solutions for Businesses, Startups & Students"
              description="From commercial e-commerce storefronts, mobile apps, and RAG AI assistants to academic project engineering—built with clean architecture and reliable execution."
            />
            <Button
              to="/services"
              variant="outline"
              rightIcon={<ArrowRight className="h-4 w-4" />}
              className="shrink-0 self-start md:self-auto"
            >
              Explore All 6 Services
            </Button>
          </div>

          <StaggerGrid className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 5. Featured Projects (4 Real Deployed Platforms) */}
      <section className="border-y border-[#DCE8F7] bg-[#F1F7FF]/55 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              align="left"
              eyebrow="Our Work — Live Portfolio"
              title="Real Deployed Websites & Digital Platforms"
              description="Explore live applications engineered across fashion e-commerce, commercial product showcases, technology agency branding, and AI-powered construction workflows."
            />
            <Button
              to="/our-work"
              variant="primary"
              rightIcon={<ArrowRight className="h-4 w-4" />}
              className="shrink-0 self-start md:self-auto"
            >
              View Full Portfolio
            </Button>
          </div>

          {/* Interactive Featured Carousel */}
          <div className="mt-10">
            <PortfolioCarousel
              projects={REAL_PORTFOLIO_PROJECTS}
              onSelect={setSelectedProject}
            />
          </div>

          {/* 4-Card Grid for Quick Scanning */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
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

      {/* 6. Industries We Serve */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              align="left"
              eyebrow="Industries We Serve"
              title="Tailored Digital Engineering Across Key Sectors"
              description="Whether you are launching a retail storefront, modernizing construction workflows, or building a final-year academic system, our solutions adapt to your domain."
            />
            <Button
              to="/industries"
              variant="outline"
              rightIcon={<ArrowRight className="h-4 w-4" />}
              className="shrink-0 self-start md:self-auto"
            >
              Explore Industries
            </Button>
          </div>

          <StaggerGrid className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((industry) => (
              <IndustryCard key={industry.id} industry={industry} />
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 7. Why Choose VM Nexora Solutions */}
      <section className="border-y border-[#DCE8F7] bg-[#F1F7FF]/45 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Choose VM Nexora Solutions"
            title="Engineering Clarity, Transparent Scope & Direct Collaboration"
            description={COMPANY_INFO.positioning}
          />

          <StaggerGrid className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {WHY_CHOOSE_ITEMS.map((item) => (
              <motion.div
                key={item.title}
                variants={fadeUpVariants}
                whileHover={{ y: -4 }}
                className="flex items-start gap-4 rounded-2xl border border-[#DCE8F7] bg-white p-6 shadow-card transition-all hover:border-[#2684FF]"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F1F7FF] text-[#0759D1]">
                  <CheckCircle2 className="h-5 w-5" />
                </span>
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

      {/* 8. Our Development Process */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Development Process"
            title="Structured Execution From Discovery to Launch"
            description="A transparent five-stage workflow built for predictable delivery across web, mobile, AI, and academic projects."
          />

          <div className="mt-14">
            <TimelineSection />
          </div>
        </div>
      </section>

      {/* 9. Client Enquiry CTA */}
      <CTASection />

      {/* 10. Direct Contact Strip */}
      <section className="border-t border-[#DCE8F7] bg-[#F1F7FF]/55 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0759D1]">
                <MapPin className="h-4 w-4" />
                <span>{COMPANY_INFO.locationFull}</span>
              </div>
              <h2 className="mt-2 text-2xl font-bold text-[#092B59] sm:text-3xl">
                Connect Directly With Our Team
              </h2>
              <p className="mt-2 text-sm text-[#60738D]">
                Discuss your website, e-commerce store, mobile app, AI workflow, or academic project directly on phone or WhatsApp.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:w-[540px]">
              {CONTACTS.map((person) => (
                <div
                  key={person.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-[#DCE8F7] bg-white px-4 py-3 shadow-sm"
                >
                  <div>
                    <p className="text-sm font-bold text-[#092B59]">{person.name}</p>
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
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#0759D1] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#092B59]"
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

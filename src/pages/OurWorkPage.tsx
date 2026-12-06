import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Globe, Info, Layers, RotateCcw, Search } from 'lucide-react';
import {
  ACADEMIC_CONCEPT_PROJECTS,
  ALL_PORTFOLIO_PROJECTS,
  PORTFOLIO_CATEGORIES,
  REAL_PORTFOLIO_PROJECTS,
} from '../data/projects';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { findSeoRoute } from '../data/seoRoutes';
import type { PortfolioCategory, ProjectItem } from '../types';
import { PageTransition, ScrollReveal } from '../components/animations/MotionPrimitives';
import { PageHeader } from '../components/sections/PageHeader';
import { PortfolioCarousel } from '../components/sections/PortfolioCarousel';
import { ProjectCard } from '../components/cards/ProjectCard';
import { ProjectModal } from '../components/sections/ProjectModal';
import { CTASection } from '../components/sections/CTASection';
import { cn } from '../lib/utils';

export function OurWorkPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All Projects');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const seo = findSeoRoute('/our-work');
  useDocumentMeta({
    title: seo?.title ?? 'Our Projects & Digital Portfolio | VM Nexora Solutions',
    description:
      seo?.description ??
      'Explore live deployed websites and platforms engineered by VM Nexora Solutions (AGVIA, Sri Venkateswara Home Solutions, NEXION, SIID Solutions) alongside academic & conceptual project blueprints.',
    canonicalPath: '/our-work',
    jsonLd: seo?.jsonLd,
  });

  useEffect(() => {
    const projectParam = searchParams.get('project');
    if (projectParam) {
      const found = ALL_PORTFOLIO_PROJECTS.find(
        (p) => p.slug === projectParam || p.id === projectParam
      );
      if (found) {
        setSelectedProject(found);
      }
    }
    const categoryParam = searchParams.get('category') as PortfolioCategory | null;
    if (categoryParam && PORTFOLIO_CATEGORIES.includes(categoryParam)) {
      setActiveCategory(categoryParam);
    }
  }, [searchParams]);

  const handleCloseModal = () => {
    setSelectedProject(null);
    if (searchParams.has('project')) {
      const next = new URLSearchParams(searchParams);
      next.delete('project');
      setSearchParams(next, { replace: true });
    }
  };

  const matchesFilters = (project: ProjectItem) => {
    const query = searchQuery.trim().toLowerCase();
    const matchesCategory =
      activeCategory === 'All Projects' ||
      project.filterCategories.includes(activeCategory);

    const matchesSearch =
      !query ||
      project.title.toLowerCase().includes(query) ||
      project.industryCategory.toLowerCase().includes(query) ||
      project.summary.toLowerCase().includes(query) ||
      project.technologies.some((t) => t.toLowerCase().includes(query));

    return matchesCategory && matchesSearch;
  };

  const filteredRealProjects = useMemo(
    () => REAL_PORTFOLIO_PROJECTS.filter(matchesFilters),
    [activeCategory, searchQuery]
  );

  const filteredAcademicProjects = useMemo(
    () => ACADEMIC_CONCEPT_PROJECTS.filter(matchesFilters),
    [activeCategory, searchQuery]
  );

  const totalMatches = filteredRealProjects.length + filteredAcademicProjects.length;

  const resetFilters = () => {
    setActiveCategory('All Projects');
    setSearchQuery('');
  };

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Our Work & Portfolio"
        title="Deployed Client Websites & Engineering Case Studies"
        description="Explore real deployed platforms delivered for e-commerce, commercial product showcases, technology branding, and AI-powered construction workflows—kept clearly distinct from academic and conceptual blueprints."
      />

      {/* Featured Carousel */}
      <section className="border-b border-[#DCE8F7] bg-[#F1F7FF]/50 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#0759D1]">
                Featured Deployments
              </span>
              <h2 className="mt-1 text-2xl font-bold text-[#092B59]">
                Live Portfolio Highlights
              </h2>
            </div>
          </div>
          <PortfolioCarousel
            projects={REAL_PORTFOLIO_PROJECTS}
            onSelect={setSelectedProject}
          />
        </div>
      </section>

      {/* Interactive Gallery & Filtering */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Separation Transparency Banner */}
          <div className="mb-8 flex items-start gap-3 rounded-2xl border border-[#DCE8F7] bg-[#F1F7FF] p-4 text-sm text-[#092B59]">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#0759D1]" />
            <p className="leading-relaxed">
              <strong>Portfolio Integrity:</strong> Real deployed websites (<strong>AGVIA</strong>, <strong>Sri Venkateswara Home Solutions</strong>, <strong>NEXION</strong>, and <strong>SIID SOLUTIONS</strong>) display actual live screenshots and external links in the first section below, kept strictly separate from <strong>Academic &amp; Conceptual Blueprints</strong>.
            </p>
          </div>

          {/* Search Bar */}
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-md">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#60738D]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects by name, industry, or tech..."
                aria-label="Search portfolio projects"
                className="w-full rounded-xl border border-[#DCE8F7] bg-white py-2.5 pr-4 pl-10 text-sm text-[#102A50] placeholder:text-[#60738D]/75 focus:border-[#0759D1] focus:outline-none focus:ring-2 focus:ring-[#0759D1]/15"
              />
            </div>

            <p className="text-xs font-medium text-[#60738D]">
              Showing <strong className="text-[#092B59]">{totalMatches}</strong>{' '}
              {totalMatches === 1 ? 'item' : 'items'}
              {activeCategory !== 'All Projects' ? ` in ${activeCategory}` : ''}
            </p>
          </div>

          {/* 8 Category Filter Pills */}
          <div
            className="mt-5 flex flex-wrap gap-2"
            role="tablist"
            aria-label="Portfolio categories"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    'relative rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer sm:text-sm',
                    isSelected
                      ? 'text-white'
                      : 'border border-[#DCE8F7] bg-white text-[#102A50] hover:border-[#2684FF] hover:bg-[#F1F7FF]'
                  )}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="active-portfolio-category-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#092B59]"
                      aria-hidden="true"
                    />
                  ) : null}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          {totalMatches === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-10 flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#DCE8F7] bg-[#F1F7FF]/50 px-6 py-14 text-center"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#0759D1] shadow-sm ring-1 ring-[#DCE8F7]">
                <Search className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-bold text-[#092B59]">
                No matching projects found
              </h3>
              <p className="mt-1.5 max-w-md text-sm text-[#60738D]">
                Try clearing your search or switching back to All Projects—or contact us to build a custom solution for your industry.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#0759D1] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#092B59] cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Reset Filters</span>
              </button>
            </motion.div>
          ) : (
            <div className="mt-10 space-y-16">
              {/* SECTION A: Real Deployed Client & Product Projects */}
              {filteredRealProjects.length > 0 ? (
                <div>
                  <ScrollReveal className="flex items-center gap-2.5 border-b border-[#DCE8F7] pb-4">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0759D1] text-white">
                      <Globe className="h-4 w-4" />
                    </span>
                    <div>
                      <h2 className="text-xl font-bold text-[#092B59] sm:text-2xl">
                        Deployed Portfolio Projects
                      </h2>
                      <p className="text-xs text-[#60738D]">
                        Live websites and platforms with verified screenshots and direct external links.
                      </p>
                    </div>
                  </ScrollReveal>

                  <motion.div
                    layout
                    className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2"
                  >
                    <AnimatePresence mode="popLayout">
                      {filteredRealProjects.map((project) => (
                        <ProjectCard
                          key={project.id}
                          project={project}
                          onSelect={setSelectedProject}
                          size="featured"
                        />
                      ))}
                    </AnimatePresence>
                  </motion.div>
                </div>
              ) : null}

              {/* SECTION B: Academic & Conceptual Blueprints */}
              {filteredAcademicProjects.length > 0 ? (
                <div>
                  <ScrollReveal className="flex items-center gap-2.5 border-b border-[#DCE8F7] pb-4">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F1F7FF] text-[#0759D1] ring-1 ring-[#DCE8F7]">
                      <Layers className="h-4 w-4" />
                    </span>
                    <div>
                      <h2 className="text-xl font-bold text-[#092B59] sm:text-2xl">
                        Academic Projects &amp; Conceptual Blueprints
                      </h2>
                      <p className="text-xs text-[#60738D]">
                        Customizable architectures available for B.Tech, M.Tech, MCA, and custom product builds (distinct from deployed client websites above).
                      </p>
                    </div>
                  </ScrollReveal>

                  <motion.div
                    layout
                    className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
                  >
                    <AnimatePresence mode="popLayout">
                      {filteredAcademicProjects.map((project) => (
                        <ProjectCard
                          key={project.id}
                          project={project}
                          onSelect={setSelectedProject}
                        />
                      ))}
                    </AnimatePresence>
                  </motion.div>
                </div>
              ) : null}
            </div>
          )}
        </div>
      </section>

      <CTASection
        title="Want to Launch a Website or Digital Platform Like These?"
        description="Get a free consultation with our team to discuss your design, features, and timeline."
      />

      <ProjectModal project={selectedProject} onClose={handleCloseModal} />
    </PageTransition>
  );
}

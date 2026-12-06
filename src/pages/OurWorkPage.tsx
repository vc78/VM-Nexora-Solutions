import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Globe,
  Info,
  Layers,
  LayoutGrid,
  List,
  MessageCircle,
  RotateCcw,
  Search,
} from 'lucide-react';
import {
  ACADEMIC_CONCEPT_PROJECTS,
  ALL_PORTFOLIO_PROJECTS,
  REAL_PORTFOLIO_PROJECTS,
} from '../data/projects';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { findSeoRoute } from '../data/seoRoutes';
import type { ProjectItem } from '../types';
import { PageTransition, ScrollReveal } from '../components/animations/MotionPrimitives';
import { PortfolioHero } from '../components/sections/PortfolioHero';
import { PortfolioShowcasePanel } from '../components/sections/PortfolioShowcasePanel';
import { PortfolioProcessTimeline } from '../components/sections/PortfolioProcessTimeline';
import { ProjectCard } from '../components/cards/ProjectCard';
import { ProjectModal } from '../components/sections/ProjectModal';
import { Button } from '../components/common/Button';
import { cn } from '../lib/utils';

type PortfolioFilterLabel =
  | 'All Projects'
  | 'Web Applications'
  | 'E-commerce'
  | 'AI / ML'
  | 'Business Websites'
  | 'Academic';

const FILTER_OPTIONS: PortfolioFilterLabel[] = [
  'All Projects',
  'Web Applications',
  'E-commerce',
  'AI / ML',
  'Business Websites',
  'Academic',
];

function mapParamToFilter(param: string | null): PortfolioFilterLabel {
  if (!param) return 'All Projects';
  const normalized = param.trim().toLowerCase();
  if (normalized === 'e-commerce') return 'E-commerce';
  if (normalized === 'business websites') return 'Business Websites';
  if (normalized.includes('ai')) return 'AI / ML';
  if (normalized.includes('academic')) return 'Academic';
  if (
    normalized.includes('web') ||
    normalized.includes('technology') ||
    normalized.includes('mobile')
  ) {
    return 'Web Applications';
  }
  return 'All Projects';
}

function matchesCategoryFilter(project: ProjectItem, filter: PortfolioFilterLabel): boolean {
  if (filter === 'All Projects') return true;
  if (filter === 'E-commerce') return project.filterCategories.includes('E-commerce');
  if (filter === 'Business Websites') {
    return project.filterCategories.includes('Business Websites');
  }
  if (filter === 'AI / ML') {
    return (
      project.filterCategories.includes('AI & Machine Learning') ||
      project.filterCategories.includes('Construction Technology')
    );
  }
  if (filter === 'Academic') {
    return project.filterCategories.includes('Academic Projects');
  }
  if (filter === 'Web Applications') {
    return (
      project.filterCategories.includes('Technology Websites') ||
      project.filterCategories.includes('E-commerce') ||
      project.filterCategories.includes('Business Websites') ||
      project.filterCategories.includes('Mobile Applications')
    );
  }
  return true;
}

export function OurWorkPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<PortfolioFilterLabel>('All Projects');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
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
      if (found) setSelectedProject(found);
    }
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setActiveCategory(mapParamToFilter(categoryParam));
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
    const matchesCategory = matchesCategoryFilter(project, activeCategory);
    const matchesSearch =
      !query ||
      project.title.toLowerCase().includes(query) ||
      project.industryCategory.toLowerCase().includes(query) ||
      project.summary.toLowerCase().includes(query) ||
      project.description.toLowerCase().includes(query) ||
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
      {/* Sections 3 & 4: Portfolio Hero + Project Statistics Strip */}
      <PortfolioHero />

      {/* Sections 6 & 7: Featured Project Showcase (Initially AGVIA) + Highlights Panel */}
      <section className="border-b border-[#DCE8F7] bg-[#F1F7FF]/45 py-8 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-4 sm:mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#0759D1]">
              Featured Deployment
            </span>
            <h2 className="mt-1 text-xl font-bold text-[#092B59] sm:text-2xl">
              Featured Live Showcase
            </h2>
          </div>

          <PortfolioShowcasePanel
            projects={REAL_PORTFOLIO_PROJECTS}
            onSelect={setSelectedProject}
          />
        </div>
      </section>

      {/* Sections 5 & 8: Filters, Search, All Projects Grid / List View */}
      <section className="py-8 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Transparency Banner */}
          <div className="mb-5 flex items-start gap-2.5 rounded-2xl border border-[#DCE8F7] bg-[#F1F7FF] p-3.5 text-xs text-[#092B59] sm:mb-7 sm:gap-3 sm:p-4 sm:text-sm">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0759D1] sm:h-5 sm:w-5" />
            <p className="leading-relaxed">
              <strong>Portfolio Integrity:</strong> Real deployed websites (<strong>AGVIA</strong>, <strong>Sri Venkateswara Home Solutions</strong>, <strong>NEXION</strong>, and <strong>SIID SOLUTIONS</strong>) display verified live URLs and statuses first, kept distinct from <strong>Academic &amp; Conceptual Blueprints</strong>.
            </p>
          </div>

          {/* All Projects Header + Search + Grid/List View Toggle */}
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-extrabold text-[#092B59] sm:text-3xl">
                All Projects
              </h2>
              <p className="mt-0.5 text-xs font-medium text-[#60738D]">
                Showing <strong className="text-[#092B59]">{totalMatches}</strong>{' '}
                {totalMatches === 1 ? 'project' : 'projects'}
                {activeCategory !== 'All Projects' ? ` in ${activeCategory}` : ''}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              {/* Search Bar */}
              <div className="relative w-full sm:w-72">
                <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#60738D]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search projects by name, category..."
                  aria-label="Search portfolio projects"
                  className="w-full rounded-xl border border-[#DCE8F7] bg-white py-2.5 pr-4 pl-10 text-sm text-[#102A50] placeholder:text-[#60738D]/75 focus:border-[#0759D1] focus:outline-none focus:ring-2 focus:ring-[#0759D1]/15"
                />
              </div>

              {/* Grid / List View Switcher */}
              <div
                className="inline-flex self-start rounded-xl border border-[#DCE8F7] bg-[#F1F7FF] p-1 sm:self-auto"
                role="group"
                aria-label="Project layout view"
              >
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  aria-pressed={viewMode === 'grid'}
                  className={cn(
                    'relative inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                    viewMode === 'grid' ? 'text-white' : 'text-[#092B59]'
                  )}
                >
                  {viewMode === 'grid' ? (
                    <motion.span
                      layoutId="ourwork-view-mode"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-lg bg-[#0759D1]"
                      aria-hidden="true"
                    />
                  ) : null}
                  <LayoutGrid className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">Grid</span>
                </button>

                <button
                  type="button"
                  onClick={() => setViewMode('list')}
                  aria-pressed={viewMode === 'list'}
                  className={cn(
                    'relative inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer',
                    viewMode === 'list' ? 'text-white' : 'text-[#092B59]'
                  )}
                >
                  {viewMode === 'list' ? (
                    <motion.span
                      layoutId="ourwork-view-mode"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-lg bg-[#0759D1]"
                      aria-hidden="true"
                    />
                  ) : null}
                  <List className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">List</span>
                </button>
              </div>
            </div>
          </div>

          {/* Horizontally Scrollable Category Filters on Mobile */}
          <div
            className="mt-4 flex flex-nowrap gap-2 overflow-x-auto pb-1.5 sm:mt-5 sm:flex-wrap sm:overflow-visible sm:pb-0"
            role="tablist"
            aria-label="Portfolio categories"
          >
            {FILTER_OPTIONS.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    'relative shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer sm:px-4 sm:text-sm',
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
                Try clearing your search or switching back to All Projects—or contact us to build a custom solution.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#0759D1] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#092B59] cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Reset Filters</span>
              </button>
            </motion.div>
          ) : (
            <div className="mt-7 space-y-10 sm:mt-10 sm:space-y-16">
              {/* Real Deployed Client Projects */}
              {filteredRealProjects.length > 0 ? (
                <div>
                  <ScrollReveal className="flex items-center gap-2.5 border-b border-[#DCE8F7] pb-3.5 sm:pb-4">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0759D1] text-white">
                      <Globe className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-[#092B59] sm:text-2xl">
                        Deployed Portfolio Projects
                      </h3>
                      <p className="text-xs text-[#60738D]">
                        Verified websites deployed across e-commerce, commercial showcase, technology, and AI construction.
                      </p>
                    </div>
                  </ScrollReveal>

                  <motion.div
                    layout
                    className={cn(
                      'mt-5 grid grid-cols-1 gap-4 sm:mt-6 sm:gap-6',
                      viewMode === 'grid' ? 'md:grid-cols-2' : 'grid-cols-1'
                    )}
                  >
                    <AnimatePresence mode="popLayout">
                      {filteredRealProjects.map((project) => (
                        <ProjectCard
                          key={project.id}
                          project={project}
                          onSelect={setSelectedProject}
                          size="featured"
                          viewMode={viewMode}
                        />
                      ))}
                    </AnimatePresence>
                  </motion.div>
                </div>
              ) : null}

              {/* Academic & Conceptual Blueprints */}
              {filteredAcademicProjects.length > 0 ? (
                <div>
                  <ScrollReveal className="flex items-center gap-2.5 border-b border-[#DCE8F7] pb-3.5 sm:pb-4">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F1F7FF] text-[#0759D1] ring-1 ring-[#DCE8F7]">
                      <Layers className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-[#092B59] sm:text-2xl">
                        Academic Projects &amp; Conceptual Blueprints
                      </h3>
                      <p className="text-xs text-[#60738D]">
                        Customizable architectures for B.Tech, M.Tech, MCA, and custom product builds.
                      </p>
                    </div>
                  </ScrollReveal>

                  <motion.div
                    layout
                    className={cn(
                      'mt-5 grid grid-cols-1 gap-4 sm:mt-6 sm:gap-6',
                      viewMode === 'grid' ? 'md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'
                    )}
                  >
                    <AnimatePresence mode="popLayout">
                      {filteredAcademicProjects.map((project) => (
                        <ProjectCard
                          key={project.id}
                          project={project}
                          onSelect={setSelectedProject}
                          viewMode={viewMode}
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

      {/* Section 10: Our Development Process (Plan -> Design -> Develop -> Test -> Deploy) */}
      <PortfolioProcessTimeline />

      {/* Section 11: Final Deep-Blue Gradient CTA Banner */}
      <section className="py-8 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#092B59] via-[#0759D1] to-[#2684FF] px-5 py-8 text-white shadow-xl sm:rounded-3xl sm:px-12 sm:py-14">
              <div
                className="pointer-events-none absolute -top-20 -right-20 hidden h-64 w-64 rounded-full bg-white/10 blur-2xl sm:block"
                aria-hidden="true"
              />
              <div className="relative flex flex-col items-start justify-between gap-5 sm:gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <span className="inline-block rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#DCE8F7] sm:text-xs">
                    VM Nexora Solutions • Hyderabad
                  </span>
                  <h2 className="mt-3 text-[clamp(1.4rem,5.5vw,2.25rem)] font-extrabold tracking-tight text-white sm:mt-4">
                    Have a Project in Mind?
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#DCE8F7] sm:mt-3 sm:text-lg">
                    Let&apos;s build a custom solution for your academic, business or startup idea.
                  </p>
                </div>

                <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:gap-3">
                  <Button
                    to="/contact"
                    variant="outline"
                    size="lg"
                    className="w-full border-white bg-white text-[#092B59] hover:bg-[#F1F7FF] sm:w-auto"
                    leftIcon={<MessageCircle className="h-4 w-4 text-[#0759D1]" />}
                  >
                    Discuss Your Project
                  </Button>
                  <Button
                    to="/get-a-quote"
                    size="lg"
                    className="w-full border border-white/30 bg-white/10 text-white shadow-none hover:bg-white/20 sm:w-auto"
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                  >
                    Get a Custom Quote
                  </Button>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <ProjectModal project={selectedProject} onClose={handleCloseModal} />
    </PageTransition>
  );
}

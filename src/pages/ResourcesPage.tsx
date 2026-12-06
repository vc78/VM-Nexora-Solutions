import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BookOpen, CheckCircle2, Clock, RotateCcw, Search, Sparkles, X } from 'lucide-react';
import {
  RESOURCE_ARTICLES,
  RESOURCE_TABS,
  type ResourceArticle,
  type ResourceTab,
} from '../data/resources';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { findSeoRoute } from '../data/seoRoutes';
import { MOTION_EASE } from '../lib/motion';
import { PageTransition } from '../components/animations/MotionPrimitives';
import { PageHeader } from '../components/sections/PageHeader';
import { CTASection } from '../components/sections/CTASection';
import { Button } from '../components/common/Button';
import { cn } from '../lib/utils';

export function ResourcesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const tabParam = searchParams.get('tab') as ResourceTab | null;
  const articleParam = searchParams.get('article');

  const [activeTab, setActiveTab] = useState<ResourceTab>(
    tabParam && RESOURCE_TABS.some((t) => t.id === tabParam) ? tabParam : 'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<ResourceArticle | null>(null);
  const [modalReadProgress, setModalReadProgress] = useState(0);

  const seo = findSeoRoute('/resources');
  useDocumentMeta({
    title: seo?.title ?? 'Technology Resources & Guides | VM Nexora Solutions',
    description:
      seo?.description ??
      'Explore technical articles, RAG & AI guides, student final-year project ideas, and full-stack deployment tutorials from VM Nexora Solutions.',
    canonicalPath: '/resources',
    jsonLd: seo?.jsonLd,
  });

  useEffect(() => {
    if (tabParam && RESOURCE_TABS.some((t) => t.id === tabParam)) {
      setActiveTab(tabParam);
    } else if (!tabParam) {
      setActiveTab('all');
    }
  }, [tabParam]);

  useEffect(() => {
    if (articleParam) {
      const found = RESOURCE_ARTICLES.find((a) => a.id === articleParam);
      if (found) setSelectedArticle(found);
    }
  }, [articleParam]);

  const handleTabChange = (tab: ResourceTab) => {
    setActiveTab(tab);
    const next = new URLSearchParams(searchParams);
    if (tab === 'all') {
      next.delete('tab');
    } else {
      next.set('tab', tab);
    }
    setSearchParams(next, { replace: true });
  };

  const handleCloseReader = () => {
    setSelectedArticle(null);
    if (searchParams.has('article')) {
      const next = new URLSearchParams(searchParams);
      next.delete('article');
      setSearchParams(next, { replace: true });
    }
  };

  const featuredArticle = RESOURCE_ARTICLES.find((a) => a.featured) ?? RESOURCE_ARTICLES[0];

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return RESOURCE_ARTICLES.filter((art) => {
      const matchesTab = activeTab === 'all' || art.tab === activeTab;
      const matchesQuery =
        !q ||
        art.title.toLowerCase().includes(q) ||
        art.summary.toLowerCase().includes(q) ||
        art.tags.some((t) => t.toLowerCase().includes(q));
      return matchesTab && matchesQuery;
    });
  }, [activeTab, searchQuery]);

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Resources & Knowledge Hub"
        title="Learn. Build. Innovate."
        description="Practical engineering guides, RAG & AI walkthroughs, student project ideas, and deployment tutorials curated by the VM Nexora Solutions team."
      />

      <section className="py-8 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Tabs (Horizontally Scrollable on Mobile) & Collapsible Search */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center justify-between gap-2">
              <div
                className="flex flex-1 flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
                role="tablist"
                aria-label="Resource categories"
              >
                {RESOURCE_TABS.map((tab) => {
                  const selected = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => handleTabChange(tab.id)}
                      className={cn(
                        'relative shrink-0 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer sm:px-4 sm:text-sm',
                        selected
                          ? 'text-white'
                          : 'border border-[#DCE8F7] bg-white text-[#102A50] hover:border-[#2684FF] hover:bg-[#F1F7FF]'
                      )}
                    >
                      {selected ? (
                        <motion.span
                          layoutId="resources-tab-pill"
                          transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-full bg-[#0759D1]"
                          aria-hidden="true"
                        />
                      ) : null}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Mobile Collapsible Search Trigger */}
              <button
                type="button"
                onClick={() => setMobileSearchOpen((prev) => !prev)}
                aria-expanded={mobileSearchOpen}
                aria-label="Toggle article search"
                className={cn(
                  'inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors lg:hidden cursor-pointer',
                  mobileSearchOpen || searchQuery
                    ? 'border-[#0759D1] bg-[#0759D1] text-white'
                    : 'border-[#DCE8F7] bg-white text-[#092B59]'
                )}
              >
                <Search className="h-4 w-4" />
              </button>
            </div>

            <div
              className={cn(
                'relative w-full lg:block lg:max-w-xs',
                mobileSearchOpen || searchQuery ? 'block' : 'hidden'
              )}
            >
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#60738D]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles & guides..."
                aria-label="Search articles and guides"
                className="w-full rounded-xl border border-[#DCE8F7] bg-white py-2.5 pr-4 pl-10 text-sm text-[#102A50] placeholder:text-[#60738D]/75 focus:border-[#0759D1] focus:outline-none focus:ring-2 focus:ring-[#0759D1]/15"
              />
            </div>
          </div>

          {/* Compact Featured Spotlight + Trending Sidebar (shown on Knowledge Hub when not searching) */}
          {activeTab === 'all' && !searchQuery.trim() ? (
            <div className="mt-5 grid grid-cols-1 gap-4 sm:mt-8 sm:gap-6 lg:grid-cols-12">
              <div className="flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#092B59] via-[#0759D1] to-[#2684FF] p-4 text-white shadow-xl sm:rounded-3xl sm:p-8 lg:col-span-7">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold text-[#DCE8F7] sm:px-3 sm:py-1 sm:text-xs">
                    <Sparkles className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                    <span>Featured • {featuredArticle.categoryLabel}</span>
                  </span>
                  <h2 className="mt-3 text-lg font-extrabold text-white sm:mt-4 sm:text-3xl">
                    {featuredArticle.title}
                  </h2>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#DCE8F7] sm:mt-3 sm:line-clamp-none sm:text-base">
                    {featuredArticle.summary}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-3.5 sm:mt-6 sm:gap-4 sm:pt-5">
                  <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#C7DCF7] sm:gap-4 sm:text-xs">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {featuredArticle.readTime}
                    </span>
                    <span>{featuredArticle.publishedDate}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedArticle(featuredArticle)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-[#092B59] shadow-md transition-transform hover:scale-[1.02] sm:min-h-[44px] sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm cursor-pointer"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="h-4 w-4 text-[#0759D1]" />
                  </button>
                </div>
              </div>

              {/* Trending / Quick Guides Sidebar (Desktop/Tablet) */}
              <div className="hidden flex-col justify-between rounded-3xl border border-[#DCE8F7] bg-[#F1F7FF]/55 p-6 shadow-card lg:flex lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-lg font-bold text-[#092B59]">Popular Engineering Guides</h2>
                    <span className="text-xs font-semibold text-[#0759D1]">Top Reads</span>
                  </div>
                  <div className="mt-4 space-y-3">
                    {RESOURCE_ARTICLES.slice(1, 4).map((guide) => (
                      <button
                        key={guide.id}
                        type="button"
                        onClick={() => setSelectedArticle(guide)}
                        className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-[#DCE8F7] bg-white p-3.5 text-left transition-all hover:border-[#2684FF] hover:shadow-sm cursor-pointer"
                      >
                        <div className="min-w-0">
                          <span className="rounded-md bg-[#F1F7FF] px-2 py-0.5 text-[10px] font-bold text-[#0759D1]">
                            {guide.categoryLabel}
                          </span>
                          <p className="mt-1.5 line-clamp-2 text-sm font-bold text-[#092B59] group-hover:text-[#0759D1]">
                            {guide.title}
                          </p>
                          <p className="mt-1 text-[11px] text-[#60738D]">
                            {guide.publishedDate} • {guide.readTime}
                          </p>
                        </div>
                        <ArrowRight className="h-4 w-4 shrink-0 text-[#60738D] transition-transform group-hover:translate-x-0.5 group-hover:text-[#0759D1]" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {/* Articles Grid (Compact Cards on Mobile) */}
          {filteredArticles.length > 0 ? (
            <div className="mt-5 grid grid-cols-1 gap-3.5 sm:mt-10 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredArticles.map((article) => (
                <motion.article
                  key={article.id}
                  whileHover={{ y: -4 }}
                  className="flex flex-col justify-between rounded-2xl border border-[#DCE8F7] bg-white p-4 shadow-card transition-all hover:border-[#2684FF] hover:shadow-card-hover sm:p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#F1F7FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#0759D1] sm:px-3 sm:py-1 sm:text-xs">
                        {article.categoryLabel}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-[#60738D] sm:text-xs">
                        <Clock className="h-3 w-3" />
                        {article.readTime}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-base font-bold leading-snug text-[#092B59] sm:mt-4 sm:text-lg">
                      {article.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#60738D] sm:mt-2 sm:line-clamp-none sm:text-sm">
                      {article.summary}
                    </p>

                    <div className="mt-3 hidden flex-wrap gap-1.5 sm:mt-4 sm:flex">
                      {article.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-[#DCE8F7] bg-[#F1F7FF]/60 px-2 py-0.5 text-[11px] font-medium text-[#092B59]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-3.5 flex items-center justify-between border-t border-[#DCE8F7] pt-3 sm:mt-6 sm:pt-4">
                    <Link
                      to={`/resources/${article.slug}`}
                      className="inline-flex min-h-[38px] items-center text-xs font-semibold text-[#60738D] hover:text-[#0759D1]"
                    >
                      Read More →
                    </Link>
                    <button
                      type="button"
                      onClick={() => setSelectedArticle(article)}
                      className="inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold text-[#0759D1] hover:text-[#092B59] sm:text-sm cursor-pointer"
                    >
                      <span>Quick Read</span>
                      <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          ) : (
            <div className="mt-10 flex flex-col items-center justify-center rounded-3xl border border-dashed border-[#DCE8F7] bg-[#F1F7FF]/45 px-6 py-14 text-center">
              <BookOpen className="h-8 w-8 text-[#0759D1]" />
              <h3 className="mt-3 text-lg font-bold text-[#092B59]">No matching guides found</h3>
              <p className="mt-1 text-sm text-[#60738D]">
                Reset filters to view all articles, student project ideas, and tutorials.
              </p>
              <button
                type="button"
                onClick={() => {
                  handleTabChange('all');
                  setSearchQuery('');
                }}
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#0759D1] px-4 py-2 text-sm font-semibold text-white cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Reset Filters</span>
              </button>
            </div>
          )}
        </div>
      </section>

      <CTASection
        title="Ready to Build One of These Architectures?"
        description="Book a free consultation or request a custom quotation for your business, startup, or academic project."
      />

      {/* Article Reader Modal */}
      <AnimatePresence>
        {selectedArticle ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseReader}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#092B59]/55 p-4 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="article-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.24, ease: MOTION_EASE.easeOutExpo }}
              onClick={(e) => e.stopPropagation()}
              onScroll={(e) => {
                const el = e.currentTarget;
                const max = el.scrollHeight - el.clientHeight;
                setModalReadProgress(max > 0 ? Math.min(100, Math.round((el.scrollTop / max) * 100)) : 100);
              }}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#DCE8F7] bg-white p-6 shadow-2xl sm:p-8"
            >
              <div className="sticky top-0 z-10 -mx-6 -mt-6 mb-5 h-1 bg-[#DCE8F7]/60 sm:-mx-8 sm:-mt-8">
                <div
                  style={{ width: `${modalReadProgress}%` }}
                  className="h-full bg-gradient-to-r from-[#2684FF] to-[#0759D1] transition-all duration-150"
                />
              </div>
              <div className="flex items-start justify-between gap-4 border-b border-[#DCE8F7] pb-4">
                <div>
                  <span className="rounded-full bg-[#F1F7FF] px-3 py-1 text-xs font-bold text-[#0759D1]">
                    {selectedArticle.categoryLabel} • {selectedArticle.readTime}
                  </span>
                  <h2 id="article-modal-title" className="mt-3 text-2xl font-bold text-[#092B59]">
                    {selectedArticle.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={handleCloseReader}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#DCE8F7] bg-[#F1F7FF] text-[#092B59] cursor-pointer"
                  aria-label="Close article"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 space-y-5">
                <p className="text-sm leading-relaxed text-[#60738D] sm:text-base">
                  {selectedArticle.summary}
                </p>

                <div className="rounded-2xl border border-[#DCE8F7] bg-[#F1F7FF]/60 p-5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#0759D1]">
                    Key Takeaways
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {selectedArticle.keyTakeaways.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-sm text-[#102A50]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0759D1]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {selectedArticle.sections.map((sec) => (
                  <div key={sec.heading}>
                    <h3 className="text-lg font-bold text-[#092B59]">{sec.heading}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#102A50] sm:text-base">
                      {sec.body}
                    </p>
                  </div>
                ))}

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE8F7] pt-5">
                  <Button variant="outline" onClick={handleCloseReader}>
                    Close Guide
                  </Button>
                  <Button
                    to="/book-consultation"
                    onClick={handleCloseReader}
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                  >
                    Discuss With Our Team
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </PageTransition>
  );
}

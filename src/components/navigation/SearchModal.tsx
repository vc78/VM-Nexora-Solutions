import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BookOpen, Briefcase, Compass, Layers, Search, X } from 'lucide-react';
import { SITE_SEARCH_INDEX, type SearchableEntry } from '../../data/navigation';
import { SERVICES } from '../../data/services';
import { ALL_PORTFOLIO_PROJECTS } from '../../data/projects';
import { INDUSTRIES } from '../../data/industries';
import { RESOURCE_ARTICLES } from '../../data/resources';
import { MOTION_EASE } from '../../lib/motion';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const categoryIcons = {
  Page: Compass,
  Service: Layers,
  Project: Briefcase,
  Resource: BookOpen,
  Industry: Compass,
};

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const allEntries = useMemo<SearchableEntry[]>(() => {
    const serviceEntries: SearchableEntry[] = SERVICES.map((s) => ({
      id: `svc-${s.id}`,
      title: s.title,
      category: 'Service',
      description: s.tagline,
      path: `/services/${s.slug}`,
      keywords: [s.title.toLowerCase(), ...s.deliverables.map((d) => d.toLowerCase())],
    }));

    const projectEntries: SearchableEntry[] = ALL_PORTFOLIO_PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      title: p.title,
      category: 'Project',
      description: `${p.industryCategory} — ${p.summary}`,
      path:
        p.classification === 'real-client'
          ? `/our-work/${p.slug}`
          : `/our-work?project=${encodeURIComponent(p.slug)}`,
      keywords: [
        p.title.toLowerCase(),
        p.industryCategory.toLowerCase(),
        ...p.technologies.map((t) => t.toLowerCase()),
      ],
    }));

    const industryEntries: SearchableEntry[] = INDUSTRIES.map((ind) => ({
      id: `ind-${ind.id}`,
      title: ind.name,
      category: 'Industry',
      description: ind.tagline,
      path: '/industries',
      keywords: [ind.name.toLowerCase(), ...ind.solutions.map((sol) => sol.toLowerCase())],
    }));

    const resourceEntries: SearchableEntry[] = RESOURCE_ARTICLES.map((art) => ({
      id: `res-${art.id}`,
      title: art.title,
      category: 'Resource',
      description: `${art.categoryLabel} • ${art.readTime}`,
      path: `/resources/${art.slug}`,
      keywords: [art.title.toLowerCase(), art.categoryLabel.toLowerCase(), ...art.tags.map((t) => t.toLowerCase())],
    }));

    return [
      ...SITE_SEARCH_INDEX,
      ...serviceEntries,
      ...projectEntries,
      ...resourceEntries,
      ...industryEntries,
    ];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return SITE_SEARCH_INDEX.slice(0, 7);
    }
    return allEntries
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.keywords.some((kw) => kw.includes(q))
      )
      .slice(0, 10);
  }, [query, allEntries]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const handleSelect = (path: string) => {
    onClose();
    navigate(path);
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-start justify-center bg-[#092B59]/50 px-4 pt-16 backdrop-blur-sm sm:pt-24"
          role="dialog"
          aria-modal="true"
          aria-label="Search VM Nexora Solutions"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: MOTION_EASE.easeOutExpo }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl overflow-hidden rounded-3xl border border-[#DCE8F7] bg-white shadow-2xl"
          >
            {/* Search Input Header */}
            <div className="flex items-center gap-3 border-b border-[#DCE8F7] bg-[#F1F7FF]/60 px-5 py-4">
              <Search className="h-5 w-5 shrink-0 text-[#0759D1]" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && results.length > 0) {
                    handleSelect(results[0].path);
                  }
                }}
                placeholder="Search services, projects, pricing, RAG articles, consultation..."
                aria-label="Search website pages, services, projects, and articles"
                className="w-full bg-transparent text-sm text-[#092B59] placeholder:text-[#60738D] focus:outline-none sm:text-base"
              />
              <button
                type="button"
                onClick={onClose}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#DCE8F7] bg-white text-[#60738D] transition-colors hover:text-[#092B59] cursor-pointer"
                aria-label="Close search"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[60vh] overflow-y-auto p-3 sm:p-4">
              <p className="px-3 pb-2 text-[11px] font-bold uppercase tracking-wider text-[#60738D]">
                {query.trim() ? `Matching Results (${results.length})` : 'Quick Navigation'}
              </p>

              {results.length > 0 ? (
                <ul className="space-y-1">
                  {results.map((item) => {
                    const Icon = categoryIcons[item.category];
                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => handleSelect(item.path)}
                          className="group flex w-full items-center justify-between gap-3 rounded-2xl px-3.5 py-3 text-left transition-colors hover:bg-[#F1F7FF] cursor-pointer"
                        >
                          <div className="flex min-w-0 items-start gap-3">
                            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F1F7FF] text-[#0759D1] ring-1 ring-[#DCE8F7] group-hover:bg-[#0759D1] group-hover:text-white">
                              <Icon className="h-4 w-4" />
                            </span>
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <p className="truncate text-sm font-bold text-[#092B59] group-hover:text-[#0759D1]">
                                  {item.title}
                                </p>
                                <span className="rounded-full border border-[#DCE8F7] bg-white px-2 py-0.5 text-[10px] font-semibold text-[#60738D]">
                                  {item.category}
                                </span>
                              </div>
                              <p className="mt-0.5 truncate text-xs text-[#60738D]">
                                {item.description}
                              </p>
                            </div>
                          </div>
                          <ArrowRight className="h-4 w-4 shrink-0 text-[#60738D] transition-transform group-hover:translate-x-0.5 group-hover:text-[#0759D1]" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <div className="py-10 text-center">
                  <p className="text-sm font-semibold text-[#092B59]">
                    No pages or articles matched &ldquo;{query}&rdquo;
                  </p>
                  <p className="mt-1 text-xs text-[#60738D]">
                    Try searching for &ldquo;e-commerce&rdquo;, &ldquo;RAG&rdquo;, &ldquo;AGVIA&rdquo;, &ldquo;pricing&rdquo;, or &ldquo;consultation&rdquo;.
                  </p>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between border-t border-[#DCE8F7] bg-[#F1F7FF]/40 px-5 py-2.5 text-[11px] text-[#60738D]">
              <span>Press Enter to open top result</span>
              <span>Esc to close</span>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

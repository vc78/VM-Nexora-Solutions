import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  ExternalLink,
  Eye,
  Layers,
  MonitorSmartphone,
  Sparkles,
  Target,
} from 'lucide-react';
import type { ProjectItem } from '../../types';
import { cn } from '../../lib/utils';

interface PortfolioShowcasePanelProps {
  projects: ProjectItem[];
  onSelect: (project: ProjectItem) => void;
}

const AGVIA_HIGHLIGHTS = [
  'Product Catalogue & Search',
  'Checkout & Payment Integration',
  'Responsive & Mobile Friendly',
  'Admin Management',
];

const PANEL_HIGHLIGHTS = [
  {
    title: '4+ Live Portfolio Projects',
    desc: 'Verified platforms running across fashion, interiors, software, and construction.',
    icon: Layers,
  },
  {
    title: 'Responsive Design',
    desc: 'Engineered from compact 320px smartphones up to wide desktop monitors.',
    icon: MonitorSmartphone,
  },
  {
    title: 'Modern Technology Stack',
    desc: 'Type-safe React, TypeScript, Spring Boot, PostgreSQL, and AI/RAG workflows.',
    icon: Cpu,
  },
  {
    title: 'Real Use Cases',
    desc: 'Built for production storefronts, dealer showcases, and engineering workflows.',
    icon: Sparkles,
  },
];

export function PortfolioShowcasePanel({
  projects,
  onSelect,
}: PortfolioShowcasePanelProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  if (projects.length === 0) return null;

  const current = projects[activeIndex];
  const featureBullets =
    current.id === 'agvia' ? AGVIA_HIGHLIGHTS : current.capabilities.slice(0, 4);

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
      {/* Section 6: Featured Project Showcase (Initially AGVIA) */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#092B59] via-[#0E376E] to-[#0759D1] p-5 text-white shadow-xl sm:rounded-3xl sm:p-7 lg:col-span-8">
        <div
          className="pointer-events-none absolute -top-24 -right-24 hidden h-64 w-64 rounded-full bg-[#2684FF]/25 blur-3xl sm:block"
          aria-hidden="true"
        />

        <div className="relative grid grid-cols-1 items-center gap-6 md:grid-cols-12">
          {/* Left Featured Details */}
          <div className="min-w-0 md:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider text-[#DCE8F7]">
                {current.projectNumber ?? 'FEATURED'}
              </span>
              <span className="rounded-full bg-[#2684FF]/30 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                {current.id === 'agvia' ? 'Fashion E-commerce Platform' : current.industryCategory}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                transition={{ duration: 0.2 }}
              >
                <h2 className="mt-3 text-2xl font-extrabold text-white sm:text-3xl">
                  {current.title}
                </h2>
                <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#DCE8F7] sm:line-clamp-none sm:text-sm">
                  {current.id === 'agvia'
                    ? 'A modern e-commerce website with product management, secure payments and a seamless shopping experience.'
                    : current.summary}
                </p>

                <ul className="mt-3.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2 sm:gap-2">
                  {featureBullets.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-1.5 text-xs text-white/95"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7BB8FF]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3.5 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-[11px] text-[#DCE8F7]">
                  <span className="font-bold text-white">Status: </span>
                  <span>{current.status}</span>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-4 flex flex-col gap-2 min-[380px]:flex-row sm:mt-5">
              {current.liveUrl ? (
                <a
                  href={current.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-bold text-[#092B59] shadow-sm transition-colors hover:bg-[#F1F7FF]"
                >
                  <span>View Live Site</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#0759D1]" />
                </a>
              ) : null}
              <button
                type="button"
                onClick={() => onSelect(current)}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/30 bg-white/10 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-white/20 cursor-pointer"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>View Details</span>
              </button>
            </div>
          </div>

          {/* Right Live Screenshot */}
          <div className="min-w-0 md:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-white/20 bg-[#092B59] shadow-2xl">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.id}
                    src={current.image}
                    alt={current.imageAlt}
                    width={current.imageWidth}
                    height={current.imageHeight}
                    initial={{ opacity: 0.4, scale: 1.03 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.3 }}
                    loading="eager"
                    className="h-full w-full object-cover object-top"
                  />
                </AnimatePresence>
              </div>
              {current.technologies.length > 0 ? (
                <div className="flex flex-wrap gap-1.5 border-t border-white/15 bg-[#092B59]/90 px-3 py-2">
                  {current.technologies.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-white/15 px-2 py-0.5 text-[10px] font-semibold text-white"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {/* Navigation Switchers & Active Indicators */}
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/15 pt-4">
          <div className="flex items-center gap-1.5">
            {projects.map((proj, idx) => (
              <button
                key={proj.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Feature ${proj.title}`}
                aria-current={activeIndex === idx ? 'true' : undefined}
                className={cn(
                  'h-2 rounded-full transition-all duration-300 cursor-pointer',
                  activeIndex === idx ? 'w-7 bg-white' : 'w-2.5 bg-white/35 hover:bg-white/60'
                )}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1))
              }
              aria-label="Previous featured project"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1))
              }
              aria-label="Next featured project"
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/25 bg-white/10 text-white hover:bg-white/20 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Section 7: Project Highlights Panel */}
      <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DCE8F7] bg-white p-5 shadow-card sm:rounded-3xl sm:p-6 lg:col-span-4">
        <div className="pointer-events-none absolute -top-10 -right-10 text-[#F1F7FF]" aria-hidden="true">
          <Target className="h-36 w-36 text-[#2684FF]/10" />
        </div>

        <div className="relative">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F7FF] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0759D1]">
            <Target className="h-3.5 w-3.5" />
            <span>Portfolio Highlights</span>
          </span>

          <div className="mt-4 space-y-3">
            {PANEL_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex items-start gap-3 rounded-xl border border-[#DCE8F7] bg-[#F1F7FF]/45 p-3"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-[#0759D1] ring-1 ring-[#DCE8F7]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-xs font-bold text-[#092B59] sm:text-sm">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-[11px] leading-relaxed text-[#60738D] sm:text-xs">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

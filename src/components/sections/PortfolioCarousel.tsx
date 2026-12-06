import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ExternalLink, Eye, Globe } from 'lucide-react';
import type { ProjectItem } from '../../types';
import { CORPORATE_EASE } from '../animations/MotionPrimitives';
import { cn } from '../../lib/utils';

interface PortfolioCarouselProps {
  projects: ProjectItem[];
  onSelect: (project: ProjectItem) => void;
}

export function PortfolioCarousel({ projects, onSelect }: PortfolioCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (projects.length === 0) return null;

  const current = projects[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="overflow-hidden rounded-3xl border border-[#DCE8F7] bg-white shadow-card">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Visual Preview Side */}
        <div className="relative aspect-[16/10] overflow-hidden bg-[#F1F7FF] lg:col-span-7 lg:aspect-auto lg:min-h-[380px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.35, ease: CORPORATE_EASE }}
              className="h-full w-full"
            >
              <img
                src={current.image}
                alt={current.imageAlt}
                width={current.imageWidth}
                height={current.imageHeight}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="h-full w-full object-cover object-top"
              />
            </motion.div>
          </AnimatePresence>

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#092B59]/40 via-transparent to-transparent" />

          <div className="absolute top-4 left-4 flex flex-wrap items-center gap-2">
            {current.projectNumber ? (
              <span className="rounded-full bg-[#092B59]/90 px-3 py-1 font-mono text-xs font-bold text-white backdrop-blur-sm">
                {current.projectNumber}
              </span>
            ) : null}
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0759D1] px-3 py-1 text-xs font-bold text-white shadow-sm">
              <Globe className="h-3.5 w-3.5" />
              Live Deployed Project
            </span>
          </div>
        </div>

        {/* Details & Controls Side */}
        <div className="flex min-w-0 flex-col justify-between p-5 sm:p-8 lg:col-span-5">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -12 }}
              transition={{ duration: 0.25 }}
              className="min-w-0"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-[#2684FF]">
                {current.industryCategory}
              </span>
              <h3 className="mt-2 text-xl font-bold text-[#092B59] sm:text-3xl">
                {current.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#60738D] sm:text-base">
                {current.summary}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {current.technologies.length > 0
                  ? current.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#DCE8F7] bg-[#F1F7FF] px-2.5 py-1 text-xs font-semibold text-[#0759D1]"
                      >
                        {tech}
                      </span>
                    ))
                  : current.capabilities.slice(0, 3).map((cap) => (
                      <span
                        key={cap}
                        className="rounded-md border border-[#DCE8F7] bg-[#F1F7FF] px-2.5 py-1 text-xs font-medium text-[#092B59]"
                      >
                        {cap}
                      </span>
                    ))}
              </div>

              <div className="mt-5 rounded-xl border border-[#DCE8F7] bg-[#F1F7FF]/60 px-3.5 py-2.5 text-xs text-[#102A50]">
                <strong className="text-[#092B59]">Status: </strong>
                {current.status}
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3">
                {current.liveUrl ? (
                  <a
                    href={current.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#0759D1] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#092B59] sm:w-auto"
                  >
                    <span>View Live Website</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                ) : null}
                <button
                  type="button"
                  onClick={() => onSelect(current)}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#DCE8F7] bg-white px-4 py-2.5 text-sm font-semibold text-[#092B59] transition-colors hover:border-[#0759D1] hover:bg-[#F1F7FF] sm:w-auto cursor-pointer"
                >
                  <Eye className="h-4 w-4 text-[#0759D1]" />
                  <span>View Case Study</span>
                </button>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Controls */}
          <div className="mt-8 flex items-center justify-between border-t border-[#DCE8F7] pt-5">
            <div className="flex items-center gap-2" role="tablist" aria-label="Featured projects">
              {projects.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Show ${item.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className={cn(
                    'h-2.5 rounded-full transition-all duration-300 cursor-pointer',
                    idx === activeIndex
                      ? 'w-8 bg-[#0759D1]'
                      : 'w-2.5 bg-[#DCE8F7] hover:bg-[#2684FF]'
                  )}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#DCE8F7] bg-white text-[#092B59] transition-colors hover:border-[#0759D1] hover:bg-[#F1F7FF] cursor-pointer"
                aria-label="Previous project"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#DCE8F7] bg-white text-[#092B59] transition-colors hover:border-[#0759D1] hover:bg-[#F1F7FF] cursor-pointer"
                aria-label="Next project"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

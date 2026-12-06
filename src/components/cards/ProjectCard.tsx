import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, ExternalLink, Eye, Globe, Layers } from 'lucide-react';
import type { ProjectItem } from '../../types';
import { cn } from '../../lib/utils';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  size?: 'default' | 'featured';
  viewMode?: 'grid' | 'list';
}

export function ProjectCard({
  project,
  onSelect,
  viewMode = 'grid',
}: ProjectCardProps) {
  const [mobileDetailsOpen, setMobileDetailsOpen] = useState(false);
  const isRealClient = project.classification === 'real-client';
  const isList = viewMode === 'list';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="h-full"
    >
      <article
        className={cn(
          'group flex h-full overflow-hidden rounded-2xl border bg-white shadow-card transition-all duration-300 hover:shadow-card-hover',
          isList ? 'flex-col md:flex-row' : 'flex-col',
          isRealClient
            ? 'border-[#2684FF]/45 hover:border-[#0759D1]'
            : 'border-[#DCE8F7] hover:border-[#2684FF]'
        )}
      >
        {/* Consistent 16:9 Cover Image with Clean Hover Zoom */}
        <div
          className={cn(
            'relative aspect-[16/9] shrink-0 overflow-hidden bg-[#F1F7FF]',
            isList
              ? 'border-b border-[#DCE8F7] md:w-72 md:border-r md:border-b-0 lg:w-80'
              : 'border-b border-[#DCE8F7]'
          )}
        >
          <img
            src={project.image}
            alt={project.imageAlt}
            width={project.imageWidth}
            height={project.imageHeight}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#092B59]/55 via-transparent to-transparent opacity-65" />

          {/* Badges */}
          <div className="absolute top-2.5 left-2.5 flex flex-wrap items-center gap-1.5 sm:top-3 sm:left-3 sm:gap-2">
            {project.projectNumber ? (
              <span className="rounded-full bg-[#092B59]/90 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-white backdrop-blur-sm sm:px-2.5 sm:py-1">
                {project.projectNumber}
              </span>
            ) : null}
            <span
              className={cn(
                'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wide shadow-sm backdrop-blur-sm sm:px-3 sm:py-1 sm:text-[11px]',
                isRealClient
                  ? 'bg-[#0759D1] text-white'
                  : 'border border-[#DCE8F7] bg-white/95 text-[#092B59]'
              )}
            >
              {isRealClient ? (
                <Globe className="h-3 w-3" />
              ) : (
                <Layers className="h-3 w-3 text-[#2684FF]" />
              )}
              {project.classificationLabel}
            </span>
          </div>

          <span className="absolute bottom-2.5 left-2.5 rounded-lg bg-[#092B59]/85 px-2.5 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm sm:bottom-3 sm:left-3 sm:py-1">
            {project.industryCategory}
          </span>
        </div>

        {/* Body */}
        <div className="flex flex-1 flex-col justify-between p-4 sm:p-6">
          <div>
            <h3 className="text-base font-bold leading-snug text-[#092B59] transition-colors group-hover:text-[#0759D1] sm:text-xl">
              {project.title}
            </h3>

            <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#60738D] sm:mt-2.5 sm:line-clamp-none sm:text-sm">
              {project.summary}
            </p>

            {/* Mobile Inline Expandable Details Drawer */}
            <div className="md:hidden">
              <AnimatePresence initial={false}>
                {mobileDetailsOpen ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-3 space-y-2.5 rounded-xl border border-[#DCE8F7] bg-[#F1F7FF]/60 p-3">
                      <p className="text-xs leading-relaxed text-[#102A50]">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {(project.technologies.length > 0
                          ? project.technologies
                          : project.capabilities.slice(0, 3)
                        ).map((item) => (
                          <span
                            key={item}
                            className="rounded-md border border-[#DCE8F7] bg-white px-2 py-0.5 text-[11px] font-semibold text-[#0759D1]"
                          >
                            {item}
                          </span>
                        ))}
                      </div>

                      <div className="rounded-lg border border-[#DCE8F7] bg-white px-2.5 py-1.5 text-[11px] text-[#102A50]">
                        <span className="font-semibold text-[#092B59]">Status: </span>
                        <span className="text-[#60738D]">{project.status}</span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onSelect(project)}
                        className="inline-flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-lg border border-[#DCE8F7] bg-white px-3 py-1.5 text-xs font-semibold text-[#0759D1] cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>View Case Study Modal</span>
                      </button>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            {/* Desktop Tech / Capabilities + Status */}
            <div className="hidden md:block">
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.technologies.length > 0
                  ? project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#DCE8F7] bg-[#F1F7FF] px-2.5 py-0.5 text-xs font-semibold text-[#0759D1]"
                      >
                        {tech}
                      </span>
                    ))
                  : project.capabilities.slice(0, 3).map((cap) => (
                      <span
                        key={cap}
                        className="rounded-md border border-[#DCE8F7] bg-[#F1F7FF]/70 px-2.5 py-0.5 text-xs font-medium text-[#092B59]"
                      >
                        {cap}
                      </span>
                    ))}
              </div>

              <div className="mt-4 rounded-xl border border-[#DCE8F7] bg-[#F1F7FF]/45 px-3 py-2 text-xs text-[#102A50]">
                <span className="font-semibold text-[#092B59]">Status: </span>
                <span className="text-[#60738D]">{project.status}</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="mt-3.5 flex flex-wrap items-center gap-2 border-t border-[#DCE8F7] pt-3 sm:mt-5 sm:gap-2.5 sm:pt-4">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0759D1] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#092B59]"
              >
                <span>View Project</span>
                <ExternalLink className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
              </a>
            ) : null}

            {/* Mobile Inline Details Toggle */}
            <button
              type="button"
              onClick={() => setMobileDetailsOpen((prev) => !prev)}
              aria-expanded={mobileDetailsOpen}
              className={cn(
                'inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#DCE8F7] bg-[#F1F7FF] px-3 py-2 text-xs font-semibold text-[#0759D1] transition-colors hover:border-[#0759D1] hover:bg-white md:hidden cursor-pointer',
                project.liveUrl ? 'flex-1' : 'w-full'
              )}
            >
              <span>{mobileDetailsOpen ? 'Hide Details' : 'View Details'}</span>
              <ChevronDown
                className={cn(
                  'h-3.5 w-3.5 transition-transform duration-200',
                  mobileDetailsOpen ? 'rotate-180' : ''
                )}
              />
            </button>

            {/* Desktop Details Modal Trigger */}
            <button
              type="button"
              onClick={() => onSelect(project)}
              className={cn(
                'hidden min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#DCE8F7] bg-[#F1F7FF] px-3.5 py-2.5 text-xs font-semibold text-[#0759D1] transition-colors hover:border-[#0759D1] hover:bg-white md:inline-flex cursor-pointer',
                project.liveUrl ? 'flex-1' : 'w-full'
              )}
            >
              <Eye className="h-3.5 w-3.5" />
              <span>View Details</span>
            </button>
          </div>
        </div>
      </article>
    </motion.div>
  );
}

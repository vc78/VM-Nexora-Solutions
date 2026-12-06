import { motion } from 'framer-motion';
import { ExternalLink, Eye, Globe, Layers } from 'lucide-react';
import type { ProjectItem } from '../../types';
import { TiltCard } from '../effects/TiltCard';
import { cn } from '../../lib/utils';

interface ProjectCardProps {
  project: ProjectItem;
  onSelect: (project: ProjectItem) => void;
  size?: 'default' | 'featured';
}

export function ProjectCard({ project, onSelect, size = 'default' }: ProjectCardProps) {
  const isRealClient = project.classification === 'real-client';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3 }}
      className="h-full"
    >
      <TiltCard>
        <article
          className={cn(
            'group flex h-full flex-col overflow-hidden rounded-2xl border bg-white shadow-card transition-all duration-300 hover:shadow-card-hover',
            isRealClient
              ? 'border-[#2684FF]/45 hover:border-[#0759D1]'
              : 'border-[#DCE8F7] hover:border-[#2684FF]'
          )}
        >
          {/* Cover Image with Hover Zoom */}
          <div
            className={cn(
              'relative overflow-hidden border-b border-[#DCE8F7] bg-[#F1F7FF]',
              size === 'featured' ? 'aspect-[16/9]' : 'aspect-[16/10]'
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

            {/* Classification & Project Number Badges */}
            <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
              {project.projectNumber ? (
                <span className="rounded-full bg-[#092B59]/90 px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-white backdrop-blur-sm">
                  {project.projectNumber}
                </span>
              ) : null}
              <span
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold tracking-wide shadow-sm backdrop-blur-sm',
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

            <span className="absolute bottom-3 left-3 rounded-lg bg-[#092B59]/85 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
              {project.industryCategory}
            </span>
          </div>

          {/* Body */}
          <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
            <div>
              <h3 className="text-xl font-bold leading-snug text-[#092B59] transition-colors group-hover:text-[#0759D1]">
                {project.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#60738D]">
                {project.summary}
              </p>

              {/* Verified Technologies OR Verified Capabilities */}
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

              {/* Status Indicator */}
              <div className="mt-4 rounded-xl border border-[#DCE8F7] bg-[#F1F7FF]/45 px-3 py-2 text-xs text-[#102A50]">
                <span className="font-semibold text-[#092B59]">Status: </span>
                <span className="text-[#60738D]">{project.status}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#DCE8F7] pt-4">
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#0759D1] px-3.5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#092B59]"
                >
                  <span>View Live Website</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ) : null}

              <button
                type="button"
                onClick={() => onSelect(project)}
                className={cn(
                  'inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#DCE8F7] bg-[#F1F7FF] px-3.5 py-2.5 text-xs font-semibold text-[#0759D1] transition-colors hover:border-[#0759D1] hover:bg-white cursor-pointer',
                  project.liveUrl ? 'flex-1' : 'w-full'
                )}
              >
                <Eye className="h-3.5 w-3.5" />
                <span>View Case Study</span>
              </button>
            </div>
          </div>
        </article>
      </TiltCard>
    </motion.div>
  );
}

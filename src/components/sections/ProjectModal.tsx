import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  Globe,
  Layers,
  Users,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../../types';
import { Button } from '../common/Button';
import { cn } from '../../lib/utils';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#092B59]/55 p-0 backdrop-blur-sm sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative h-[100dvh] w-full max-w-3xl overflow-y-auto rounded-none border border-[#DCE8F7] bg-white shadow-2xl sm:h-auto sm:max-h-[90dvh] sm:rounded-3xl"
          >
            {/* Header Image */}
            <div className="relative aspect-[16/8.5] w-full overflow-hidden border-b border-[#DCE8F7] bg-[#F1F7FF]">
              <img
                src={project.image}
                alt={project.imageAlt}
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#092B59]/85 via-[#092B59]/25 to-transparent" />

              <button
                type="button"
                onClick={onClose}
                className="absolute top-3 right-3 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#092B59]/75 text-white backdrop-blur-sm transition-colors hover:bg-[#092B59] sm:top-4 sm:right-4 cursor-pointer"
                aria-label="Close case study"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="absolute right-6 bottom-5 left-6">
                <div className="flex flex-wrap items-center gap-2">
                  {project.projectNumber ? (
                    <span className="rounded-full bg-white/20 px-3 py-1 font-mono text-xs font-bold text-white backdrop-blur-sm">
                      {project.projectNumber}
                    </span>
                  ) : null}
                  <span
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold',
                      project.classification === 'real-client'
                        ? 'bg-[#0759D1] text-white'
                        : 'bg-white text-[#092B59]'
                    )}
                  >
                    {project.classification === 'real-client' ? (
                      <Globe className="h-3.5 w-3.5" />
                    ) : (
                      <Layers className="h-3.5 w-3.5 text-[#2684FF]" />
                    )}
                    {project.classificationLabel}
                  </span>
                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                    {project.industryCategory}
                  </span>
                </div>
                <h2
                  id="project-modal-title"
                  className="mt-2.5 text-2xl font-bold text-white sm:text-3xl"
                >
                  {project.title}
                </h2>
              </div>
            </div>

            {/* Body */}
            <div className="space-y-6 p-6 sm:p-8">
              {project.classification === 'academic-concept' ? (
                <div className="rounded-xl border border-[#DCE8F7] bg-[#F1F7FF] p-3.5 text-xs leading-relaxed text-[#092B59]">
                  <strong>Academic &amp; Conceptual Blueprint:</strong> This is an illustrative architecture that VM Nexora Solutions builds and customizes for students or organizations—separate from our deployed client websites.
                </div>
              ) : (
                <div className="flex flex-col gap-3 rounded-xl border border-[#DCE8F7] bg-[#F1F7FF] p-4 text-xs text-[#092B59] sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <span className="font-bold uppercase tracking-wider text-[#0759D1]">
                      Deployment Status:{' '}
                    </span>
                    <span className="font-medium text-[#102A50]">{project.status}</span>
                  </div>
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-[#0759D1] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#092B59]"
                    >
                      <span>Open Live Site</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
              )}

              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#0759D1]">
                  Overview &amp; Problem-to-Solution Fit
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#102A50] sm:text-base">
                  {project.description}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#60738D] sm:text-sm">
                  Engineered for <strong>{project.targetAudience}</strong> to address usability, workflow clarity, and scalable product presentation across desktop and mobile devices.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <div className="rounded-2xl border border-[#DCE8F7] bg-[#F1F7FF]/50 p-5">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#092B59]">
                    <Cpu className="h-4 w-4 text-[#0759D1]" />
                    <span>Solution Highlights</span>
                  </div>
                  <ul className="mt-3 space-y-2.5">
                    {project.architectureHighlights.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-[#102A50]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0759D1]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-2xl border border-[#DCE8F7] bg-[#F1F7FF]/50 p-5">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#092B59]">
                    <Layers className="h-4 w-4 text-[#0759D1]" />
                    <span>Key Deliverables</span>
                  </div>
                  <ul className="mt-3 space-y-2.5">
                    {project.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-sm text-[#102A50]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2684FF]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {project.technologies.length > 0 ? (
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#092B59]">
                    Verified Technologies
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#DCE8F7] bg-[#F1F7FF] px-3 py-1 text-xs font-semibold text-[#0759D1]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ) : (
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-[#092B59]">
                    Platform Capabilities
                  </h3>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {project.capabilities.map((cap) => (
                      <span
                        key={cap}
                        className="rounded-lg border border-[#DCE8F7] bg-[#F1F7FF] px-3 py-1 text-xs font-semibold text-[#092B59]"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex items-start gap-2.5 rounded-xl border border-[#DCE8F7] bg-white p-4 text-sm text-[#60738D]">
                <Users className="mt-0.5 h-5 w-5 shrink-0 text-[#0759D1]" />
                <div>
                  <span className="font-semibold text-[#092B59]">Designed For: </span>
                  {project.targetAudience}
                </div>
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-[#DCE8F7] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <Button variant="outline" onClick={onClose}>
                  Close Case Study
                </Button>
                <div className="flex flex-wrap gap-3">
                  {project.classification === 'real-client' ? (
                    <Button
                      to={`/our-work/${project.slug}`}
                      variant="outline"
                      onClick={onClose}
                    >
                      Dedicated Case Study Page
                    </Button>
                  ) : null}
                  {project.liveUrl ? (
                    <Button
                      href={project.liveUrl}
                      variant="secondary"
                      rightIcon={<ExternalLink className="h-4 w-4" />}
                    >
                      View Live Website
                    </Button>
                  ) : null}
                  <Button
                    to={`/contact?project=${encodeURIComponent(project.title)}`}
                    onClick={onClose}
                    rightIcon={<ArrowRight className="h-4 w-4" />}
                  >
                    Request Similar Solution
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

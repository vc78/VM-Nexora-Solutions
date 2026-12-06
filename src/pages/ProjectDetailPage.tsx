import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Cpu, ExternalLink, Globe, Layers, Users } from 'lucide-react';
import { REAL_PORTFOLIO_PROJECTS } from '../data/projects';
import { findSeoRoute } from '../data/seoRoutes';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageTransition, ScrollReveal } from '../components/animations/MotionPrimitives';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Button } from '../components/common/Button';
import { CTASection } from '../components/sections/CTASection';
import { NotFoundPage } from './NotFoundPage';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = REAL_PORTFOLIO_PROJECTS.find((p) => p.slug === slug);
  const seo = findSeoRoute(project ? `/our-work/${project.slug}` : '');

  useDocumentMeta({
    title: seo?.title ?? (project ? `${project.title} | VM Nexora Solutions` : 'Project | VM Nexora'),
    description: seo?.description ?? project?.summary ?? 'Deployed portfolio project by VM Nexora Solutions.',
    canonicalPath: project ? `/our-work/${project.slug}` : '/our-work',
    jsonLd: seo?.jsonLd,
  });

  if (!project) {
    return <NotFoundPage />;
  }

  const otherProjects = REAL_PORTFOLIO_PROJECTS.filter((p) => p.slug !== project.slug);

  return (
    <PageTransition>
      <section className="border-b border-[#DCE8F7] bg-gradient-to-b from-[#F1F7FF] to-white py-10 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Our Work', path: '/our-work' },
              { name: project.title, path: `/our-work/${project.slug}` },
            ]}
          />

          <div className="mt-5 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                {project.projectNumber ? (
                  <span className="rounded-full bg-[#092B59] px-3 py-1 font-mono text-xs font-bold text-white">
                    {project.projectNumber}
                  </span>
                ) : null}
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0759D1] px-3 py-1 text-xs font-bold text-white">
                  <Globe className="h-3.5 w-3.5" />
                  <span>{project.industryCategory}</span>
                </span>
              </div>

              <h1 className="mt-4 text-[clamp(1.75rem,3.6vw,2.9rem)] leading-[1.16] font-extrabold text-[#092B59]">
                {project.title}
              </h1>

              <p className="mt-4 text-base leading-relaxed text-[#60738D]">
                {project.description}
              </p>

              <div className="mt-5 rounded-xl border border-[#DCE8F7] bg-white px-4 py-3 text-xs text-[#102A50]">
                <strong className="text-[#0759D1]">Deployment Status: </strong>
                {project.status}
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                {project.liveUrl ? (
                  <Button
                    href={project.liveUrl}
                    size="lg"
                    rightIcon={<ExternalLink className="h-4 w-4" />}
                  >
                    View Live Website
                  </Button>
                ) : null}
                <Button
                  to={`/contact?project=${encodeURIComponent(project.title)}`}
                  variant="outline"
                  size="lg"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Request Similar Solution
                </Button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-[#DCE8F7] bg-white shadow-card">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  width={project.imageWidth}
                  height={project.imageHeight}
                  loading="eager"
                  fetchPriority="high"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <ScrollReveal className="rounded-3xl border border-[#DCE8F7] bg-white p-6 shadow-card sm:p-8">
              <div className="flex items-center gap-2 text-lg font-bold text-[#092B59]">
                <Cpu className="h-5 w-5 text-[#0759D1]" />
                <h2>Architecture &amp; Platform Highlights</h2>
              </div>
              <ul className="mt-4 space-y-3">
                {project.architectureHighlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#102A50]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0759D1]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>

            <ScrollReveal delay={0.06} className="rounded-3xl border border-[#DCE8F7] bg-[#F1F7FF]/55 p-6 shadow-card sm:p-8">
              <div className="flex items-center gap-2 text-lg font-bold text-[#092B59]">
                <Layers className="h-5 w-5 text-[#0759D1]" />
                <h2>Deliverables &amp; Capabilities</h2>
              </div>
              <ul className="mt-4 space-y-3">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#102A50]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2684FF]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </ScrollReveal>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {project.technologies.length > 0 ? (
              <div className="rounded-2xl border border-[#DCE8F7] bg-white p-6">
                <h2 className="text-sm font-bold uppercase tracking-wider text-[#092B59]">
                  Verified Technologies
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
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
              <div className="rounded-2xl border border-[#DCE8F7] bg-white p-6">
                <h2 className="text-sm font-bold uppercase tracking-wider text-[#092B59]">
                  Core Capabilities
                </h2>
                <div className="mt-3 flex flex-wrap gap-2">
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

            <div className="flex items-center gap-3 rounded-2xl border border-[#DCE8F7] bg-white p-6 text-sm text-[#60738D]">
              <Users className="h-5 w-5 shrink-0 text-[#0759D1]" />
              <div>
                <span className="font-semibold text-[#092B59]">Industry Audience: </span>
                {project.targetAudience}
              </div>
            </div>
          </div>

          <div className="mt-12 border-t border-[#DCE8F7] pt-8">
            <h2 className="text-xl font-bold text-[#092B59]">More Deployed Projects</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {otherProjects.map((other) => (
                <Link
                  key={other.slug}
                  to={`/our-work/${other.slug}`}
                  className="rounded-2xl border border-[#DCE8F7] bg-white p-4 shadow-sm transition-all hover:border-[#0759D1]"
                >
                  <span className="text-[11px] font-bold uppercase text-[#2684FF]">
                    {other.industryCategory}
                  </span>
                  <p className="mt-1 text-base font-bold text-[#092B59]">{other.title}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </PageTransition>
  );
}

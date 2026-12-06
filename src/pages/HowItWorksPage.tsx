import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { findSeoRoute } from '../data/seoRoutes';
import { PageTransition } from '../components/animations/MotionPrimitives';
import { PageHeader } from '../components/sections/PageHeader';
import { TimelineSection } from '../components/sections/TimelineSection';
import { CTASection } from '../components/sections/CTASection';

export function HowItWorksPage() {
  const seo = findSeoRoute('/how-it-works');
  useDocumentMeta({
    title: seo?.title ?? 'Development Process | VM Nexora Solutions',
    description:
      seo?.description ??
      'Follow our structured five-step workflow: Discovery, UI/UX & Architecture, Engineering, Cloud Deployment & Documentation, and Guided Handover.',
    canonicalPath: '/how-it-works',
    jsonLd: seo?.jsonLd,
  });

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Our Process"
        title="How We Take Your Project From Idea to Handover"
        description="A structured five-step execution workflow engineered for clarity, predictable delivery within one week for agreed requirements, and confident college submissions."
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <TimelineSection />
        </div>
      </section>

      <CTASection
        title="Start Step 01: Discuss Your Requirements"
        description="Reach out with your branch, project idea, or college guidelines and let us map out your development plan."
      />
    </PageTransition>
  );
}

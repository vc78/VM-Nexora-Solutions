import { INDUSTRIES } from '../data/industries';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { findSeoRoute } from '../data/seoRoutes';
import { PageTransition, StaggerGrid } from '../components/animations/MotionPrimitives';
import { PageHeader } from '../components/sections/PageHeader';
import { IndustryCard } from '../components/cards/IndustryCard';
import { CTASection } from '../components/sections/CTASection';

export function IndustriesPage() {
  const seo = findSeoRoute('/industries');
  useDocumentMeta({
    title: seo?.title ?? 'Industries We Serve in Hyderabad | VM Nexora Solutions',
    description:
      seo?.description ??
      'Digital engineering for Education & Students, Retail & E-commerce, Fashion & Lifestyle, Construction & Real Estate, Healthcare, Small Businesses, and Startups & Technology Companies.',
    canonicalPath: '/industries',
    jsonLd: seo?.jsonLd,
  });

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Industries We Serve"
        title="Domain-Focused Software & Digital Growth Solutions"
        description="We tailor websites, e-commerce platforms, mobile apps, AI workflows, and academic engineering to the real workflows of each industry we support."
      />

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES.map((industry) => (
              <IndustryCard key={industry.id} industry={industry} />
            ))}
          </StaggerGrid>
        </div>
      </section>

      <CTASection
        title="Looking for Industry-Specific Software or Digital Support?"
        description="Tell us about your business or academic domain and we will recommend the right architecture and service division."
      />
    </PageTransition>
  );
}

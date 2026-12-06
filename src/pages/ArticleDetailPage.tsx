import { useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, User } from 'lucide-react';
import { RESOURCE_ARTICLES } from '../data/resources';
import { findSeoRoute } from '../data/seoRoutes';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageTransition, ScrollReveal } from '../components/animations/MotionPrimitives';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { Button } from '../components/common/Button';
import { CTASection } from '../components/sections/CTASection';
import { NotFoundPage } from './NotFoundPage';

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = RESOURCE_ARTICLES.find((a) => a.slug === slug || a.id === slug);
  const seo = findSeoRoute(article ? `/resources/${article.slug}` : '');
  const articleRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: articleRef,
    offset: ['start start', 'end end'],
  });
  const readingScale = useSpring(scrollYProgress, { stiffness: 220, damping: 28 });

  useDocumentMeta({
    title: seo?.title ?? (article ? `${article.title} | VM Nexora Solutions` : 'Article | VM Nexora'),
    description: seo?.description ?? article?.summary ?? 'Engineering guide by VM Nexora Solutions.',
    canonicalPath: article ? `/resources/${article.slug}` : '/resources',
    ogType: 'article',
    jsonLd: seo?.jsonLd,
  });

  if (!article) {
    return <NotFoundPage />;
  }

  const related = RESOURCE_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <PageTransition>
      {/* Sticky Reading Progress Indicator */}
      <div className="sticky top-[64px] sm:top-[72px] z-30 h-1 w-full bg-[#DCE8F7]/60" aria-hidden="true">
        <motion.div
          style={{ scaleX: readingScale, originX: 0 }}
          className="h-full bg-gradient-to-r from-[#2684FF] via-[#0759D1] to-[#092B59]"
        />
      </div>

      <article ref={articleRef}>
        <header className="border-b border-[#DCE8F7] bg-gradient-to-b from-[#F1F7FF] to-white py-10 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <Breadcrumbs
              items={[
                { name: 'Home', path: '/' },
                { name: 'Resources', path: '/resources' },
                { name: article.title, path: `/resources/${article.slug}` },
              ]}
            />

            <span className="mt-5 inline-block rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#0759D1] ring-1 ring-[#DCE8F7]">
              {article.categoryLabel}
            </span>

            <h1 className="mt-4 text-[clamp(1.7rem,3.6vw,2.75rem)] leading-[1.18] font-extrabold text-[#092B59]">
              {article.title}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-[#60738D] sm:text-lg">
              {article.summary}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[#DCE8F7] pt-4 text-xs font-medium text-[#60738D]">
              <span className="inline-flex items-center gap-1.5 text-[#092B59]">
                <User className="h-3.5 w-3.5 text-[#0759D1]" />
                {article.author}
              </span>
              <span>Published: {article.publishedDate}</span>
              <span>Updated: {article.isoModifiedDate}</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-[#0759D1]" />
                {article.readTime}
              </span>
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#DCE8F7] bg-[#F1F7FF]/65 p-6 sm:p-8">
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#0759D1]">
              Key Engineering Takeaways
            </h2>
            <ul className="mt-4 space-y-3">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm font-medium text-[#102A50] sm:text-base">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0759D1]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <ScrollReveal className="mt-10 space-y-8">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-2xl font-bold text-[#092B59]">{section.heading}</h2>
                <p className="mt-3 text-base leading-relaxed text-[#102A50]">
                  {section.body}
                </p>
              </section>
            ))}
          </ScrollReveal>

          {/* Contextual Internal Service Link */}
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#DCE8F7] bg-white p-6 shadow-card sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#2684FF]">
                Related Service Division
              </p>
              <h2 className="mt-1 text-lg font-bold text-[#092B59]">
                Need Expert Implementation Help?
              </h2>
            </div>
            <Button
              to={article.relatedServicePath}
              rightIcon={<ArrowRight className="h-4 w-4" />}
            >
              {article.relatedServiceLabel}
            </Button>
          </div>

          <div className="mt-12 border-t border-[#DCE8F7] pt-8">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-xl font-bold text-[#092B59]">Continue Reading</h2>
              <Link
                to="/resources"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0759D1] hover:text-[#092B59]"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>All Resources</span>
              </Link>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to={`/resources/${item.slug}`}
                  className="rounded-2xl border border-[#DCE8F7] bg-white p-4 shadow-sm transition-all hover:border-[#0759D1]"
                >
                  <span className="text-[11px] font-bold text-[#0759D1]">{item.categoryLabel}</span>
                  <p className="mt-1.5 text-sm font-bold text-[#092B59]">{item.title}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </article>

      <CTASection />
    </PageTransition>
  );
}

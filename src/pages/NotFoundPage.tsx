import { ArrowLeft } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageTransition } from '../components/animations/MotionPrimitives';
import { Button } from '../components/common/Button';

export function NotFoundPage() {
  useDocumentMeta({
    title: 'Page Not Found (404) | VM Nexora Solutions',
    description: 'The requested page could not be found on VM Nexora Solutions.',
    canonicalPath: '/404',
    robots: 'noindex, follow',
  });

  return (
    <PageTransition>
      <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:py-32">
        <span className="rounded-full border border-[#DCE8F7] bg-[#F1F7FF] px-4 py-1 font-mono text-xs font-bold text-[#0759D1]">
          404 • PAGE NOT FOUND
        </span>
        <h1 className="mt-5 text-3xl font-extrabold text-[#092B59] sm:text-4xl">
          We couldn&apos;t find that page
        </h1>
        <p className="mt-3 text-base text-[#60738D]">
          The URL you visited may have moved. Use the navigation bar or return to the VM Nexora Solutions homepage.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button to="/" leftIcon={<ArrowLeft className="h-4 w-4" />}>
            Back to Home
          </Button>
          <Button to="/our-work" variant="outline">
            View Our Work
          </Button>
        </div>
      </section>
    </PageTransition>
  );
}

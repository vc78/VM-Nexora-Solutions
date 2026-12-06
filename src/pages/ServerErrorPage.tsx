import { RefreshCw, ArrowLeft } from 'lucide-react';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { PageTransition } from '../components/animations/MotionPrimitives';
import { Button } from '../components/common/Button';

export function ServerErrorPage() {
  useDocumentMeta({
    title: 'Temporary Service Error (500) | VM Nexora Solutions',
    description: 'An unexpected error occurred. Please retry or return to the VM Nexora Solutions homepage.',
    canonicalPath: '/500',
    robots: 'noindex, nofollow',
  });

  return (
    <PageTransition>
      <section className="mx-auto flex max-w-2xl flex-col items-center justify-center px-4 py-24 text-center sm:py-32">
        <span className="rounded-full border border-[#DCE8F7] bg-[#F1F7FF] px-4 py-1 font-mono text-xs font-bold text-[#0759D1]">
          500 • TEMPORARY SERVICE ISSUE
        </span>
        <h1 className="mt-5 text-3xl font-extrabold text-[#092B59] sm:text-4xl">
          We hit an unexpected snag
        </h1>
        <p className="mt-3 text-base text-[#60738D]">
          Please refresh the page or return home. You can also reach our Hyderabad team directly via WhatsApp if the issue persists.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button
            onClick={() => window.location.reload()}
            leftIcon={<RefreshCw className="h-4 w-4" />}
          >
            Reload Page
          </Button>
          <Button to="/" variant="outline" leftIcon={<ArrowLeft className="h-4 w-4" />}>
            Back to Home
          </Button>
        </div>
      </section>
    </PageTransition>
  );
}

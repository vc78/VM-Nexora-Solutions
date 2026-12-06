import { ArrowRight, MessageCircle } from 'lucide-react';
import { Button } from '../common/Button';
import { ScrollReveal } from '../animations/MotionPrimitives';

interface CTASectionProps {
  title?: string;
  description?: string;
}

export function CTASection({
  title = 'Ready to Discuss Your Project or Digital Solution?',
  description = 'Connect with VM Nexora Solutions in Hyderabad to align on your scope, architecture, custom quote, or academic project package.',
}: CTASectionProps) {

  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#092B59] via-[#0759D1] to-[#2684FF] px-6 py-12 text-white shadow-xl sm:px-12 sm:py-16">
            <div
              className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-white/10 blur-2xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#2684FF]/30 blur-2xl"
              aria-hidden="true"
            />

            <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-block rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#DCE8F7]">
                  VM Nexora Solutions • Hyderabad
                </span>
                <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  {title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#DCE8F7] sm:text-lg">
                  {description}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  to="/get-a-quote"
                  variant="outline"
                  size="lg"
                  className="border-white bg-white text-[#092B59] hover:bg-[#F1F7FF]"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Get a Quote
                </Button>
                <Button
                  to="/book-consultation"
                  size="lg"
                  className="border border-white/30 bg-white/10 text-white shadow-none hover:bg-white/20"
                  leftIcon={<MessageCircle className="h-4 w-4" />}
                >
                  Book Consultation
                </Button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

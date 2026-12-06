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
    <section className="py-8 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#092B59] via-[#0759D1] to-[#2684FF] px-5 py-7 text-white shadow-xl sm:rounded-3xl sm:px-12 sm:py-14">
            <div
              className="pointer-events-none absolute -top-20 -right-20 hidden h-64 w-64 rounded-full bg-white/10 blur-2xl sm:block"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-16 hidden h-64 w-64 rounded-full bg-[#2684FF]/30 blur-2xl sm:block"
              aria-hidden="true"
            />

            <div className="relative flex flex-col items-start justify-between gap-5 sm:gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-block rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#DCE8F7] sm:px-3.5 sm:text-xs">
                  VM Nexora Solutions • Hyderabad
                </span>
                <h2 className="mt-3 text-[clamp(1.35rem,5.5vw,2.25rem)] font-extrabold tracking-tight text-white sm:mt-4">
                  {title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#DCE8F7] sm:mt-3 sm:text-lg">
                  {description}
                </p>
              </div>

              <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row sm:gap-3">
                <Button
                  to="/get-a-quote"
                  variant="outline"
                  size="lg"
                  className="w-full border-white bg-white text-[#092B59] hover:bg-[#F1F7FF] sm:w-auto"
                  rightIcon={<ArrowRight className="h-4 w-4" />}
                >
                  Get a Quote
                </Button>
                <Button
                  to="/book-consultation"
                  size="lg"
                  className="w-full border border-white/30 bg-white/10 text-white shadow-none hover:bg-white/20 sm:w-auto"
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

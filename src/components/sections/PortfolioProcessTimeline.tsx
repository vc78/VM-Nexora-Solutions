import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ClipboardList, Code2, Gauge, Layers, Rocket } from 'lucide-react';
import { CORPORATE_EASE } from '../animations/MotionPrimitives';

const PROCESS_STAGES = [
  {
    number: '01',
    title: 'Plan',
    subtitle: 'Requirements & Scope',
    icon: ClipboardList,
  },
  {
    number: '02',
    title: 'Design',
    subtitle: 'UI/UX & Architecture',
    icon: Layers,
  },
  {
    number: '03',
    title: 'Develop',
    subtitle: 'Build & Integration',
    icon: Code2,
  },
  {
    number: '04',
    title: 'Test',
    subtitle: 'Quality & Performance',
    icon: Gauge,
  },
  {
    number: '05',
    title: 'Deploy',
    subtitle: 'Go Live & Support',
    icon: Rocket,
  },
];

export function PortfolioProcessTimeline() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <section
      ref={ref}
      aria-labelledby="portfolio-process-heading"
      className="border-t border-[#DCE8F7] bg-[#F1F7FF]/40 py-10 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-[#DCE8F7] bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0759D1] sm:text-xs">
            Execution Framework
          </span>
          <h2
            id="portfolio-process-heading"
            className="mt-2.5 text-[clamp(1.4rem,5.5vw,2.15rem)] font-extrabold text-[#092B59] sm:mt-3"
          >
            Our Development Process
          </h2>
        </div>

        {/* Desktop Horizontal 5-Stage Timeline with Progressive SVG Line Drawing */}
        <div className="relative mt-10 hidden lg:block">
          <div className="pointer-events-none absolute top-9 right-[10%] left-[10%] h-8" aria-hidden="true">
            <svg viewBox="0 0 800 32" preserveAspectRatio="none" className="h-full w-full">
              <line
                x1="0"
                y1="16"
                x2="800"
                y2="16"
                stroke="#DCE8F7"
                strokeWidth="2.5"
              />
              <motion.line
                x1="0"
                y1="16"
                x2="800"
                y2="16"
                stroke="#0759D1"
                strokeWidth="2.5"
                initial={{ pathLength: 0 }}
                animate={inView ? { pathLength: 1 } : undefined}
                transition={{ duration: 0.85, ease: 'easeInOut' }}
              />
            </svg>
          </div>

          <div className="grid grid-cols-5 gap-5">
            {PROCESS_STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              return (
                <motion.div
                  key={stage.number}
                  initial={{ opacity: 0, y: 14 }}
                  animate={inView ? { opacity: 1, y: 0 } : undefined}
                  transition={{
                    duration: 0.35,
                    delay: 0.1 + idx * 0.1,
                    ease: CORPORATE_EASE,
                  }}
                  className="relative flex flex-col items-center rounded-2xl border border-[#DCE8F7] bg-white p-5 text-center shadow-card"
                >
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#0759D1]/25 bg-[#F1F7FF] text-[#0759D1] shadow-xs">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="mt-3 font-mono text-[11px] font-bold text-[#2684FF]">
                    {stage.number}
                  </span>
                  <h3 className="mt-0.5 text-base font-bold text-[#092B59]">
                    {stage.title}
                  </h3>
                  <p className="mt-1 text-xs text-[#60738D]">{stage.subtitle}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet Compact Vertical Timeline (< lg) */}
        <div className="relative mt-6 space-y-2.5 pl-6 lg:hidden">
          <div
            className="absolute top-3 bottom-3 left-[11px] w-0.5 bg-[#0759D1]/30"
            aria-hidden="true"
          />
          {PROCESS_STAGES.map((stage) => {
            const Icon = stage.icon;
            return (
              <div
                key={stage.number}
                className="relative flex items-center justify-between gap-3 rounded-xl border border-[#DCE8F7] bg-white px-3.5 py-2.5 shadow-xs"
              >
                <span className="absolute -left-6 flex h-6 w-6 items-center justify-center rounded-full bg-[#0759D1] font-mono text-[10px] font-bold text-white">
                  {stage.number}
                </span>
                <div className="min-w-0">
                  <h3 className="text-xs font-bold text-[#092B59] sm:text-sm">
                    {stage.title}
                  </h3>
                  <p className="text-[11px] text-[#60738D]">{stage.subtitle}</p>
                </div>
                <Icon className="h-4 w-4 shrink-0 text-[#0759D1]" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

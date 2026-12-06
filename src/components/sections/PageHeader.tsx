import { motion } from 'framer-motion';
import { CORPORATE_EASE } from '../animations/MotionPrimitives';

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden border-b border-[#DCE8F7] bg-gradient-to-b from-[#F1F7FF] to-white py-8 sm:py-16 lg:py-20">
      <div className="corporate-grid-bg pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0.96, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: CORPORATE_EASE }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-[#DCE8F7] bg-white px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#0759D1] shadow-sm sm:px-3.5 sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2684FF]" aria-hidden="true" />
            {eyebrow}
          </span>
          <h1 className="mt-3 text-[clamp(1.65rem,7.2vw,3rem)] leading-[1.16] font-extrabold tracking-tight text-[#092B59] sm:mt-4">
            {title}
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-[#60738D] sm:mt-4 sm:text-lg">
            {description}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

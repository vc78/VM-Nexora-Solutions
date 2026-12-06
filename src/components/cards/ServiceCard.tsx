import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  ChevronDown,
  Code2,
  GraduationCap,
  ShoppingBag,
  Smartphone,
  TrendingUp,
} from 'lucide-react';
import type { ServiceItem } from '../../types';
import { fadeUpVariants } from '../animations/MotionPrimitives';
import { SpotlightCard } from '../effects/SpotlightCard';
import { Button } from '../common/Button';
import { cn } from '../../lib/utils';

const serviceIconMap = {
  'graduation-cap': GraduationCap,
  'shopping-bag': ShoppingBag,
  smartphone: Smartphone,
  bot: Bot,
  'trending-up': TrendingUp,
  code: Code2,
};

interface ServiceCardProps {
  service: ServiceItem;
  defaultExpanded?: boolean;
}

export function ServiceCard({ service, defaultExpanded = false }: ServiceCardProps) {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const Icon = serviceIconMap[service.iconName];

  return (
    <motion.div variants={fadeUpVariants} whileHover={{ y: -5 }} className="h-full">
      <SpotlightCard className="group relative flex h-full flex-col justify-between p-6 sm:p-7">
        {/* Animated Top Accent Border */}
        <span
          className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#0759D1] to-[#2684FF] transition-transform duration-300 group-hover:scale-x-100"
          aria-hidden="true"
        />

        <div>
          <div className="flex items-start justify-between gap-4">
            <motion.div
              whileHover={{ rotate: [0, -6, 6, 0], scale: 1.08 }}
              transition={{ duration: 0.45 }}
              className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-[#F1F7FF] text-[#0759D1] ring-1 ring-[#DCE8F7] transition-colors duration-300 group-hover:bg-[#0759D1] group-hover:text-white group-hover:ring-[#0759D1] group-hover:shadow-[0_8px_20px_-4px_rgba(7,89,209,0.45)]"
            >
              <Icon className="h-6 w-6" />
            </motion.div>

            <div className="flex flex-col items-end gap-1.5">
              <span className="font-mono text-xs font-bold tracking-widest text-[#2684FF]">
                DIVISION {service.letter}
              </span>
              <span
                className={cn(
                  'rounded-full px-2.5 py-0.5 text-[11px] font-semibold',
                  service.isAcademicPricing
                    ? 'bg-[#0759D1]/10 text-[#0759D1]'
                    : 'border border-[#DCE8F7] bg-[#F1F7FF] text-[#092B59]'
                )}
              >
                {service.pricingDisplay}
              </span>
            </div>
          </div>

          <h3 className="mt-5 text-xl font-bold text-[#092B59]">{service.title}</h3>
          <p className="mt-1.5 text-sm font-medium text-[#0759D1]">{service.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-[#60738D]">{service.description}</p>

          <ul className="mt-5 space-y-2">
            {service.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#102A50]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0759D1]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <AnimatePresence initial={false}>
            {expanded ? (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.28 }}
                className="overflow-hidden"
              >
                <div className="mt-5 rounded-xl border border-[#DCE8F7] bg-[#F1F7FF]/80 p-4 text-sm backdrop-blur-sm">
                  <p className="font-semibold text-[#092B59]">Solution Architecture &amp; Scope</p>
                  <p className="mt-1.5 leading-relaxed text-[#60738D]">
                    {service.detailedOverview}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {service.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#DCE8F7] bg-white px-2 py-0.5 text-[11px] font-semibold text-[#092B59]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <p className="mt-3 text-xs font-semibold text-[#0759D1]">
                    Ideal For:{' '}
                    <span className="font-normal text-[#102A50]">{service.idealFor}</span>
                  </p>

                  <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                    <Button
                      to={`/contact?service=${encodeURIComponent(service.title)}`}
                      size="sm"
                      className="w-full sm:w-auto"
                      rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
                    >
                      {service.isAcademicPricing
                        ? 'Enquire Academic Project'
                        : 'Request a Custom Quote'}
                    </Button>
                    {service.isAcademicPricing ? (
                      <Button to="/pricing" variant="outline" size="sm" className="w-full sm:w-auto">
                        View ₹9,999 / ₹14,999 Packages
                      </Button>
                    ) : null}
                  </div>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#DCE8F7] pt-4">
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#0759D1] transition-colors hover:text-[#092B59] cursor-pointer"
            aria-expanded={expanded}
          >
            <span>{expanded ? 'Hide Details' : 'Explore Details'}</span>
            <ChevronDown
              className={cn(
                'h-4 w-4 transition-transform duration-200',
                expanded ? 'rotate-180' : ''
              )}
            />
          </button>

          <Button
            to={`/services/${service.slug}`}
            variant="ghost"
            size="sm"
            className="px-2.5 text-xs font-semibold text-[#092B59] hover:text-[#0759D1]"
            rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
          >
            Service Details
          </Button>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}

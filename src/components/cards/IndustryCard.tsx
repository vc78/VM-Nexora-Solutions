import { motion } from 'framer-motion';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  GraduationCap,
  HeartPulse,
  Rocket,
  ShoppingCart,
  Sparkles,
  Store,
} from 'lucide-react';
import type { IndustryItem } from '../../types';
import { fadeUpVariants } from '../animations/MotionPrimitives';
import { Button } from '../common/Button';

const industryIcons = {
  'graduation-cap': GraduationCap,
  'shopping-cart': ShoppingCart,
  sparkles: Sparkles,
  building: Building2,
  'heart-pulse': HeartPulse,
  store: Store,
  rocket: Rocket,
};

interface IndustryCardProps {
  industry: IndustryItem;
}

export function IndustryCard({ industry }: IndustryCardProps) {
  const Icon = industryIcons[industry.iconName];

  return (
    <motion.article
      variants={fadeUpVariants}
      whileHover={{ y: -5 }}
      className="group flex flex-col justify-between rounded-2xl border border-[#DCE8F7] bg-white p-6 shadow-card transition-all duration-300 hover:border-[#2684FF] hover:shadow-card-hover"
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F1F7FF] text-[#0759D1] ring-1 ring-[#DCE8F7] transition-colors duration-300 group-hover:bg-[#0759D1] group-hover:text-white">
            <Icon className="h-5 w-5" />
          </div>
          <span className="rounded-full border border-[#DCE8F7] bg-[#F1F7FF] px-3 py-1 text-[11px] font-semibold text-[#0759D1]">
            {industry.recommendedService}
          </span>
        </div>

        <h3 className="mt-4 text-lg font-bold text-[#092B59]">{industry.name}</h3>
        <p className="mt-1 text-xs font-semibold text-[#2684FF]">{industry.tagline}</p>
        <p className="mt-2.5 text-sm leading-relaxed text-[#60738D]">
          {industry.description}
        </p>

        <ul className="mt-4 space-y-2 border-t border-[#DCE8F7] pt-4">
          {industry.solutions.map((solution) => (
            <li key={solution} className="flex items-start gap-2 text-xs font-medium text-[#102A50] sm:text-sm">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0759D1]" />
              <span>{solution}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 pt-2">
        <Button
          to={`/contact?service=${encodeURIComponent(industry.recommendedService)}`}
          variant="outline"
          size="sm"
          className="w-full"
          rightIcon={<ArrowRight className="h-3.5 w-3.5" />}
        >
          Discuss {industry.name} Solution
        </Button>
      </div>
    </motion.article>
  );
}

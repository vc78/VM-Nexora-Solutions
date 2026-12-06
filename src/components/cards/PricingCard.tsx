import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, ChevronDown, Star } from 'lucide-react';
import type { PricingPackage } from '../../types';
import { fadeUpVariants } from '../animations/MotionPrimitives';
import { Button } from '../common/Button';
import { cn } from '../../lib/utils';

interface PricingCardProps {
  pkg: PricingPackage;
}

export function PricingCard({ pkg }: PricingCardProps) {
  const [showAllFeatures, setShowAllFeatures] = useState(false);
  const isPopular = Boolean(pkg.isPopular);
  const hasMoreOnMobile = pkg.features.length > 2;

  return (
    <motion.article
      variants={fadeUpVariants}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.28 }}
      className={cn(
        'relative flex flex-col justify-between overflow-hidden rounded-2xl border p-4 transition-all duration-300 sm:rounded-3xl sm:p-8 lg:p-9',
        isPopular
          ? 'border-[#0759D1] bg-gradient-to-b from-[#F1F7FF] via-white to-white shadow-[0_18px_40px_-14px_rgba(7,89,209,0.22)] ring-2 ring-[#0759D1]/20'
          : 'border-[#DCE8F7] bg-white shadow-card hover:border-[#2684FF] hover:shadow-card-hover'
      )}
    >
      {isPopular ? (
        <motion.div
          animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
          className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#0759D1] via-[#2684FF] to-[#092B59] bg-[length:200%_auto]"
          aria-hidden="true"
        />
      ) : null}

      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-lg bg-[#F1F7FF] px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-[#0759D1] ring-1 ring-[#DCE8F7] sm:px-3 sm:text-xs">
            {pkg.code}
          </span>

          {isPopular ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#0759D1] to-[#2684FF] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white shadow-sm sm:px-3.5 sm:text-xs">
              <Star className="h-3 w-3 fill-current sm:h-3.5 sm:w-3.5" />
              <span>Most Popular</span>
            </span>
          ) : null}
        </div>

        <div className="mt-3.5 flex flex-col gap-1 sm:mt-5">
          <h3 className="text-lg font-bold text-[#092B59] sm:text-2xl">{pkg.name}</h3>
          <p className="text-xs leading-relaxed text-[#60738D] sm:text-sm">{pkg.subtitle}</p>
        </div>

        <div className="mt-4 flex flex-wrap items-baseline gap-2 border-y border-[#DCE8F7] py-3 sm:mt-6 sm:py-5">
          <span className="font-display text-[clamp(1.75rem,6vw,2.75rem)] font-extrabold tracking-tight text-[#092B59]">
            {pkg.price}
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#60738D] sm:text-xs">
            All-inclusive within scope
          </span>
        </div>

        <p className="mt-4 text-[11px] font-bold uppercase tracking-wider text-[#0759D1] sm:mt-6 sm:text-xs">
          Package Includes
        </p>

        <ul className="mt-2.5 space-y-2 sm:mt-4 sm:space-y-3.5">
          {pkg.features.map((feature, idx) => (
            <li
              key={feature}
              className={cn(
                'items-start gap-2.5 text-xs font-medium text-[#102A50] sm:gap-3 sm:text-sm',
                idx >= 2 && !showAllFeatures ? 'hidden md:flex' : 'flex'
              )}
            >
              <CheckCircle2
                className={cn(
                  'mt-0.5 h-4 w-4 shrink-0 sm:h-5 sm:w-5',
                  isPopular ? 'text-[#0759D1]' : 'text-[#2684FF]'
                )}
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {hasMoreOnMobile ? (
          <button
            type="button"
            onClick={() => setShowAllFeatures((prev) => !prev)}
            aria-expanded={showAllFeatures}
            className="mt-2.5 inline-flex min-h-[38px] items-center gap-1.5 text-xs font-semibold text-[#0759D1] hover:text-[#092B59] md:hidden cursor-pointer"
          >
            <span>
              {showAllFeatures
                ? 'Hide Extra Features'
                : `Show All ${pkg.features.length} Features`}
            </span>
            <ChevronDown
              className={cn(
                'h-3.5 w-3.5 transition-transform duration-200',
                showAllFeatures ? 'rotate-180' : ''
              )}
            />
          </button>
        ) : null}
      </div>

      <div className="mt-5 pt-2 sm:mt-8 sm:pt-4">
        <Button
          to={`/contact?package=${encodeURIComponent(pkg.packageValue)}`}
          variant={isPopular ? 'primary' : 'outline'}
          size="lg"
          magnetic
          className="w-full"
          rightIcon={<ArrowRight className="h-4 w-4" />}
        >
          {pkg.ctaLabel}
        </Button>
      </div>
    </motion.article>
  );
}

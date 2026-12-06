import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Star } from 'lucide-react';
import type { PricingPackage } from '../../types';
import { fadeUpVariants } from '../animations/MotionPrimitives';
import { Button } from '../common/Button';
import { cn } from '../../lib/utils';

interface PricingCardProps {
  pkg: PricingPackage;
}

export function PricingCard({ pkg }: PricingCardProps) {
  const isPopular = Boolean(pkg.isPopular);

  return (
    <motion.article
      variants={fadeUpVariants}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.28 }}
      className={cn(
        'relative flex flex-col justify-between overflow-hidden rounded-3xl border p-7 transition-all duration-300 sm:p-9',
        isPopular
          ? 'border-[#0759D1] bg-gradient-to-b from-[#F1F7FF] via-white to-white shadow-[0_20px_50px_-15px_rgba(7,89,209,0.24)] ring-2 ring-[#0759D1]/20'
          : 'border-[#DCE8F7] bg-white shadow-card hover:border-[#2684FF] hover:shadow-card-hover'
      )}
    >
      {isPopular ? (
        <>
          <motion.div
            animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            className="pointer-events-none absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-[#0759D1] via-[#2684FF] to-[#092B59] bg-[length:200%_auto]"
            aria-hidden="true"
          />
          <div className="absolute top-5 right-6 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0759D1] to-[#2684FF] px-4 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-md">
            <Star className="h-3.5 w-3.5 fill-current" />
            <span>Most Popular</span>
          </div>
        </>
      ) : null}

      <div>
        <div className="flex items-center justify-between gap-3">
          <span className="rounded-lg bg-[#F1F7FF] px-3 py-1 font-mono text-xs font-bold tracking-wider text-[#0759D1] ring-1 ring-[#DCE8F7]">
            {pkg.code}
          </span>
        </div>

        <h3 className="mt-5 text-2xl font-bold text-[#092B59]">{pkg.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#60738D]">{pkg.subtitle}</p>

        <div className="mt-6 flex flex-wrap items-baseline gap-2 border-y border-[#DCE8F7] py-5">
          <span className="font-display text-[clamp(1.85rem,4vw,2.75rem)] font-extrabold tracking-tight text-[#092B59]">
            {pkg.price}
          </span>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#60738D]">
            All-inclusive within scope
          </span>
        </div>

        <p className="mt-6 text-xs font-bold uppercase tracking-wider text-[#0759D1]">
          Package Includes
        </p>
        <ul className="mt-4 space-y-3.5">
          {pkg.features.map((feature) => (
            <li key={feature} className="flex items-start gap-3 text-sm font-medium text-[#102A50]">
              <CheckCircle2
                className={cn(
                  'mt-0.5 h-5 w-5 shrink-0',
                  isPopular ? 'text-[#0759D1]' : 'text-[#2684FF]'
                )}
              />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 pt-4">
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

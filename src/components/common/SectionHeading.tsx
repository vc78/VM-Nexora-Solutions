import { ScrollReveal } from '../animations/MotionPrimitives';
import { cn } from '../../lib/utils';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
}: SectionHeadingProps) {
  const isCenter = align === 'center';

  return (
    <ScrollReveal
      className={cn(
        'max-w-3xl',
        isCenter ? 'mx-auto text-center' : 'text-left',
        className
      )}
    >
      {eyebrow ? (
        <span className="inline-flex items-center gap-2 rounded-full border border-[#DCE8F7] bg-[#F1F7FF] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#0759D1]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#2684FF]" aria-hidden="true" />
          {eyebrow}
        </span>
      ) : null}
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#092B59] sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-[#60738D] sm:text-lg">
          {description}
        </p>
      ) : null}
    </ScrollReveal>
  );
}

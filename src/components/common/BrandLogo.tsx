import { Link } from 'react-router-dom';
import { cn } from '../../lib/utils';

interface BrandLogoProps {
  variant?: 'default' | 'inverted';
  size?: 'sm' | 'md' | 'lg';
  asLink?: boolean;
  className?: string;
  onClick?: () => void;
}

export function BrandLogo({
  variant = 'default',
  size = 'md',
  asLink = true,
  className,
  onClick,
}: BrandLogoProps) {
  const isInverted = variant === 'inverted';

  const heightClass = {
    sm: 'h-9 sm:h-10',
    md: 'h-10 sm:h-11',
    lg: 'h-12 sm:h-14',
  }[size];

  const content = (
    <span
      className={cn(
        'inline-flex items-center select-none',
        isInverted
          ? 'rounded-2xl bg-white px-3.5 py-2 shadow-sm ring-1 ring-white/20'
          : '',
        className
      )}
    >
      <picture>
        <source srcSet="/Logo.webp" type="image/webp" />
        <img
          src="/Logo.png"
          width={560}
          height={186}
          loading="eager"
          decoding="async"
          fetchPriority="high"
          alt="VM Nexora Solutions — Technology & Digital Solutions, Hyderabad"
          className={cn('w-auto object-contain', heightClass)}
        />
      </picture>
    </span>
  );

  if (!asLink) {
    return content;
  }

  return (
    <Link
      to="/"
      onClick={onClick}
      className="inline-flex shrink-0 items-center rounded-xl focus-visible:outline-2 focus-visible:outline-[#0759D1]"
      aria-label="VM Nexora Solutions — Hyderabad Home"
    >
      {content}
    </Link>
  );
}

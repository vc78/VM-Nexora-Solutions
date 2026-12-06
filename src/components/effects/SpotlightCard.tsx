import type { ReactNode } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { usePointerCapability } from '../../hooks/usePointerCapability';
import { cn } from '../../lib/utils';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

export function SpotlightCard({ children, className }: SpotlightCardProps) {
  const { allowCursorEffects } = usePointerCapability();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${mouseX}px ${mouseY}px, rgba(38, 132, 255, 0.13), transparent 75%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!allowCursorEffects) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className={cn(
        'group/spot relative overflow-hidden rounded-2xl border border-[#DCE8F7] bg-white/85 backdrop-blur-md shadow-card transition-all duration-300 hover:border-[#2684FF] hover:shadow-card-hover',
        className
      )}
    >
      {allowCursorEffects ? (
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
          style={{ background: spotlight }}
          aria-hidden="true"
        />
      ) : null}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}

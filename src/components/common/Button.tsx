import type { ReactNode } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { Link } from 'react-router-dom';
import { usePointerCapability } from '../../hooks/usePointerCapability';
import { cn } from '../../lib/utils';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  magnetic?: boolean;
}

interface ActionButtonProps extends BaseProps {
  to?: undefined;
  href?: undefined;
  type?: 'button' | 'submit' | 'reset';
  onClick?: () => void;
  disabled?: boolean;
  ariaLabel?: string;
}

interface RouterLinkButtonProps extends BaseProps {
  to: string;
  href?: undefined;
  onClick?: () => void;
  ariaLabel?: string;
}

interface ExternalLinkButtonProps extends BaseProps {
  href: string;
  to?: undefined;
  target?: string;
  rel?: string;
  onClick?: () => void;
  ariaLabel?: string;
}

export type ButtonProps = ActionButtonProps | RouterLinkButtonProps | ExternalLinkButtonProps;

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-[#0759D1] text-white hover:bg-[#092B59] shadow-[0_8px_20px_-6px_rgba(7,89,209,0.45)] hover:shadow-[0_14px_28px_-6px_rgba(7,89,209,0.55)] border border-transparent',
  secondary:
    'bg-[#F1F7FF] text-[#0759D1] hover:bg-[#DCE8F7]/70 border border-[#DCE8F7]',
  outline:
    'bg-white text-[#092B59] hover:bg-[#F1F7FF] hover:border-[#2684FF] border border-[#DCE8F7]',
  ghost: 'bg-transparent text-[#102A50] hover:bg-[#F1F7FF] border border-transparent',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-[38px] px-4 text-sm rounded-lg gap-1.5',
  md: 'min-h-[44px] px-5 text-sm rounded-xl gap-2',
  lg: 'min-h-[48px] px-6 text-base rounded-xl gap-2.5',
};

export function Button(props: ButtonProps) {
  const {
    children,
    variant = 'primary',
    size = 'md',
    className,
    leftIcon,
    rightIcon,
    ariaLabel,
    magnetic = size === 'lg' || variant === 'primary',
  } = props;

  const { allowCursorEffects } = usePointerCapability();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springX = useSpring(mx, { stiffness: 260, damping: 20 });
  const springY = useSpring(my, { stiffness: 260, damping: 20 });

  const enableMagnetic = magnetic && allowCursorEffects;

  const onMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!enableMagnetic) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
    mx.set(dx);
    my.set(dy);
  };

  const onMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  const classes = cn(
    'inline-flex items-center justify-center font-semibold transition-all duration-200 cursor-pointer select-none whitespace-nowrap disabled:opacity-50 disabled:pointer-events-none',
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  const inner = (
    <>
      {leftIcon ? <span className="shrink-0">{leftIcon}</span> : null}
      <span>{children}</span>
      {rightIcon ? <span className="shrink-0">{rightIcon}</span> : null}
    </>
  );

  if (props.to !== undefined) {
    return (
      <motion.div
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        style={enableMagnetic ? { x: springX, y: springY } : undefined}
        whileHover={{ y: -1, scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        className="inline-flex"
      >
        <Link to={props.to} onClick={props.onClick} className={classes} aria-label={ariaLabel}>
          {inner}
        </Link>
      </motion.div>
    );
  }

  if (props.href !== undefined) {
    return (
      <motion.a
        onMouseMove={onMouseMove}
        onMouseLeave={onMouseLeave}
        style={enableMagnetic ? { x: springX, y: springY } : undefined}
        whileHover={{ y: -1, scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        href={props.href}
        target={props.target ?? '_blank'}
        rel={props.rel ?? 'noopener noreferrer'}
        onClick={props.onClick}
        className={classes}
        aria-label={ariaLabel}
      >
        {inner}
      </motion.a>
    );
  }

  return (
    <motion.button
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={enableMagnetic ? { x: springX, y: springY } : undefined}
      whileHover={{ y: -1, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      type={props.type ?? 'button'}
      onClick={props.onClick}
      disabled={props.disabled}
      className={classes}
      aria-label={ariaLabel}
    >
      {inner}
    </motion.button>
  );
}

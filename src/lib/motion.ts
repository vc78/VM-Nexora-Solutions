import type { Transition, Variants } from 'framer-motion';

export const MOTION_EASE = {
  easeOutExpo: [0.16, 1, 0.3, 1] as const,
  easeInOut: [0.65, 0, 0.35, 1] as const,
  corporate: [0.22, 1, 0.36, 1] as const,
};

export const MOTION_SPRING = {
  soft: { type: 'spring', stiffness: 120, damping: 20 } satisfies Transition,
  snappy: { type: 'spring', stiffness: 300, damping: 30 } satisfies Transition,
  bouncy: { type: 'spring', stiffness: 400, damping: 15 } satisfies Transition,
};

export const MOTION_DURATION = {
  micro: 0.15,
  base: 0.35,
  section: 0.65,
} as const;

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION_DURATION.base, ease: MOTION_EASE.easeOutExpo },
  },
};

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: MOTION_DURATION.base, ease: MOTION_EASE.easeOutExpo },
  },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: MOTION_DURATION.base, ease: MOTION_EASE.easeOutExpo },
  },
};

export const slideLeft: Variants = {
  hidden: { opacity: 0, x: 20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: MOTION_DURATION.base, ease: MOTION_EASE.easeOutExpo },
  },
};

export const slideRight: Variants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: MOTION_DURATION.base, ease: MOTION_EASE.easeOutExpo },
  },
};

export const maskReveal: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: MOTION_EASE.easeOutExpo },
  },
};

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.03,
    },
  },
};

export const dropdownPanelVariants: Variants = {
  hidden: { opacity: 0, y: 8, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.2, ease: MOTION_EASE.easeOutExpo },
  },
  exit: {
    opacity: 0,
    y: 6,
    scale: 0.98,
    transition: { duration: 0.14, ease: MOTION_EASE.easeInOut },
  },
};

export const mobileDrawerVariants: Variants = {
  hidden: { opacity: 0, x: '100%' },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.28, ease: MOTION_EASE.easeOutExpo },
  },
  exit: {
    opacity: 0,
    x: '100%',
    transition: { duration: 0.22, ease: MOTION_EASE.easeInOut },
  },
};

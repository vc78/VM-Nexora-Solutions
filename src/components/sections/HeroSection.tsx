import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  Cpu,
  Globe,
  GraduationCap,
  Layers,
  ShoppingBag,
  Smartphone,
  Terminal,
} from 'lucide-react';
import { COMPANY_INFO, TECH_HIGHLIGHTS } from '../../data/site';
import { usePointerCapability } from '../../hooks/usePointerCapability';
import { Button } from '../common/Button';
import { LazyVantaNet } from '../effects/LazyVantaNet';
import {
  AnimatedGradientText,
  CORPORATE_EASE,
  StaggerGrid,
  fadeUpVariants,
} from '../animations/MotionPrimitives';

const highlightIcons = {
  globe: Globe,
  cpu: Cpu,
  smartphone: Smartphone,
  'graduation-cap': GraduationCap,
};

function HeroSolutionsIllustration() {
  const { allowCursorEffects, prefersReducedMotion } = usePointerCapability();
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothX = useSpring(mouseX, { stiffness: 150, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 150, damping: 22 });

  const rotateX = useTransform(smoothY, [0, 1], [5, -5]);
  const rotateY = useTransform(smoothX, [0, 1], [-5, 5]);
  const floatOffsetX = useTransform(smoothX, [0, 1], [-10, 10]);
  const floatOffsetY = useTransform(smoothY, [0, 1], [-8, 8]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!allowCursorEffects) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width);
    mouseY.set((e.clientY - rect.top) / rect.height);
  };

  const handleLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative mx-auto w-full max-w-[540px] overflow-hidden py-1 sm:overflow-visible sm:py-10"
    >
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1, 1.05, 1], opacity: [0.4, 0.65, 0.4] }
        }
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-4 -z-10 hidden rounded-full bg-gradient-to-tr from-[#2684FF]/25 via-[#0759D1]/14 to-[#F1F7FF] blur-2xl sm:block"
        aria-hidden="true"
      />

      {/* Main Engineering Console Mockup with Desktop 3D Parallax */}
      <motion.div
        initial={{ opacity: 0.94, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: CORPORATE_EASE }}
        style={
          allowCursorEffects
            ? { rotateX, rotateY, transformPerspective: 1100 }
            : undefined
        }
        className="relative mx-auto w-full rounded-2xl border border-[#DCE8F7] bg-white/95 p-2.5 shadow-[0_18px_42px_-16px_rgba(9,43,89,0.16)] sm:w-[92%] sm:p-4 sm:shadow-[0_24px_60px_-15px_rgba(9,43,89,0.18)]"
      >
        <div className="flex items-center justify-between gap-2 rounded-t-xl border-b border-[#DCE8F7] bg-[#F1F7FF] px-3 py-2 sm:px-3.5 sm:py-2.5">
          <div className="flex shrink-0 items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#092B59]/25" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#0759D1]/40" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#2684FF]/60" />
          </div>
          <div className="flex min-w-0 items-center gap-1.5 rounded-md bg-white px-2.5 py-0.5 font-mono text-[10px] font-medium text-[#60738D] ring-1 ring-[#DCE8F7] sm:text-[11px]">
            <Terminal className="h-3 w-3 shrink-0 text-[#0759D1]" />
            <span className="truncate">vm-nexora-platform.ts</span>
          </div>
          <span className="shrink-0 text-[10px] font-semibold uppercase tracking-wider text-[#0759D1]">
            Live
          </span>
        </div>

        <div className="grid grid-cols-1 gap-2.5 rounded-b-xl bg-[#092B59] p-3 text-left text-xs text-white sm:grid-cols-12 sm:gap-3 sm:p-5">
          <div className="min-w-0 space-y-1.5 font-mono text-[11px] leading-relaxed sm:col-span-7 sm:space-y-2">
            <div className="flex items-center gap-2 text-[#7BB8FF]">
              <span className="text-white/40">01</span>
              <span>export const</span>
              <span className="text-white">solutions</span>
              <span>= {'{'}</span>
            </div>
            <div className="flex items-center gap-2 pl-3 text-[#C7DCF7] sm:pl-4">
              <span className="text-white/40">02</span>
              <span>web: &apos;E-Commerce &amp; Portals&apos;,</span>
            </div>
            <div className="flex items-center gap-2 pl-3 text-[#C7DCF7] sm:pl-4">
              <span className="text-white/40">03</span>
              <span>mobile: &apos;Android &amp; Cross-App&apos;,</span>
            </div>
            <div className="flex items-center gap-2 pl-3 text-[#C7DCF7] sm:pl-4">
              <span className="text-white/40">04</span>
              <span>ai: &apos;Chatbots &amp; RAG&apos;,</span>
            </div>
            <div className="hidden items-center gap-2 pl-3 text-[#C7DCF7] sm:flex sm:pl-4">
              <span className="text-white/40">05</span>
              <span>academic: &apos;Final-Year&apos;,</span>
            </div>
            <div className="flex items-center gap-2 text-[#7BB8FF]">
              <span className="text-white/40">06</span>
              <span>{'}'};</span>
            </div>
            <div className="mt-2 flex items-center gap-2 rounded-lg bg-white/10 px-2.5 py-1.5 text-[10px] text-[#7BB8FF]">
              <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-[#2684FF]" />
              <span>6 Engineering Divisions Active</span>
            </div>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-white/15 bg-white/5 p-3 sm:col-span-5">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-[#7BB8FF]">
                Architecture
              </p>
              <div className="mt-2.5 space-y-2">
                <div className="rounded-lg bg-[#0759D1]/60 px-2 py-1.5 text-[10px] font-medium text-white ring-1 ring-[#2684FF]/40">
                  Web &amp; Mobile UI
                </div>
                <div className="mx-auto h-2 w-px bg-[#2684FF]/60" />
                <div className="rounded-lg bg-white/10 px-2 py-1.5 text-[10px] font-medium text-[#DCE8F7]">
                  AI / RAG &amp; APIs
                </div>
                <div className="mx-auto h-2 w-px bg-[#2684FF]/60" />
                <div className="rounded-lg bg-white/10 px-2 py-1.5 text-[10px] font-medium text-[#DCE8F7]">
                  Cloud &amp; Database
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-2 h-2 w-28 rounded-full bg-[#DCE8F7]" aria-hidden="true" />
      </motion.div>

      {/* Floating 3D Element 1: Web & E-commerce */}
      <motion.div
        style={allowCursorEffects ? { x: floatOffsetX, y: floatOffsetY } : undefined}
        initial={{ opacity: 0, y: 10 }}
        animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: [0, -6, 0] }}
        transition={{
          opacity: { duration: 0.35, delay: 0.15 },
          y: { duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute top-0 left-1 hidden items-center gap-2.5 rounded-xl border border-[#DCE8F7] bg-white/95 px-3.5 py-2 shadow-card backdrop-blur-sm sm:flex"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F1F7FF] text-[#0759D1]">
          <ShoppingBag className="h-4 w-4" />
        </span>
        <div>
          <p className="text-xs font-bold text-[#092B59]">Web &amp; E-Commerce</p>
          <p className="text-[10px] text-[#60738D]">Storefronts &amp; Portals</p>
        </div>
      </motion.div>

      {/* Floating 3D Element 2: AI & RAG */}
      <motion.div
        style={allowCursorEffects ? { x: floatOffsetX, y: floatOffsetY } : undefined}
        initial={{ opacity: 0, y: 10 }}
        animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: [0, 6, 0] }}
        transition={{
          opacity: { duration: 0.35, delay: 0.2 },
          y: { duration: 5.2, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute top-0 right-1 hidden items-center gap-2.5 rounded-xl border border-[#DCE8F7] bg-white/95 px-3.5 py-2 shadow-card backdrop-blur-sm sm:flex"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#092B59] text-white">
          <Bot className="h-4 w-4" />
        </span>
        <div>
          <p className="text-xs font-bold text-[#092B59]">AI &amp; Automation</p>
          <p className="text-[10px] text-[#60738D]">Chatbots • RAG • LLMs</p>
        </div>
      </motion.div>

      {/* Floating 3D Element 3: Mobile Apps */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: [0, 5, 0] }}
        transition={{
          opacity: { duration: 0.35, delay: 0.25 },
          y: { duration: 4.8, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute bottom-0 left-2 hidden items-center gap-2.5 rounded-xl border border-[#DCE8F7] bg-white/95 px-3.5 py-2 shadow-card backdrop-blur-sm sm:flex"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F1F7FF] text-[#0759D1]">
          <Smartphone className="h-4 w-4" />
        </span>
        <div>
          <p className="text-xs font-bold text-[#092B59]">Mobile Applications</p>
          <p className="text-[10px] text-[#60738D]">Android &amp; Cross-Platform</p>
        </div>
      </motion.div>

      {/* Floating 3D Element 4: Academic Projects */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: [0, -5, 0] }}
        transition={{
          opacity: { duration: 0.35, delay: 0.3 },
          y: { duration: 5.6, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute right-2 bottom-0 hidden items-center gap-2.5 rounded-xl border border-[#DCE8F7] bg-white/95 px-3.5 py-2 shadow-card backdrop-blur-sm sm:flex"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F1F7FF] text-[#2684FF]">
          <GraduationCap className="h-4 w-4" />
        </span>
        <div>
          <p className="text-xs font-bold text-[#092B59]">Academic Engineering</p>
          <p className="text-[10px] text-[#60738D]">B.Tech • M.Tech • MCA</p>
        </div>
      </motion.div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:hidden">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE8F7] bg-[#F1F7FF] px-3 py-1 text-[11px] font-semibold text-[#0759D1]">
          <Layers className="h-3.5 w-3.5" />
          <span>Web • Mobile • AI/RAG • Academic</span>
        </span>
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-[#DCE8F7] bg-[#F1F7FF]">
      {/* Lazy-Loaded Vanta.js NET + Gradient Mesh & Particle Network Fallback */}
      <LazyVantaNet />
      <div className="corporate-grid-bg pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 pt-6 pb-8 sm:px-6 sm:pt-12 sm:pb-14 lg:px-8 lg:pt-18 lg:pb-22">
        <div className="grid grid-cols-1 items-center gap-6 sm:gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Positioning Copy with Crisp Immediate LCP Visibility */}
          <div className="min-w-0 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0.94, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: CORPORATE_EASE }}
              className="inline-flex max-w-full items-center gap-2 rounded-full border border-[#DCE8F7] bg-white/95 px-3 py-1 text-[11px] font-semibold text-[#0759D1] shadow-sm sm:px-3.5 sm:py-1.5 sm:text-xs"
            >
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#2684FF]" aria-hidden="true" />
              <span className="truncate">{COMPANY_INFO.name} • {COMPANY_INFO.locationFull}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0.96, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: CORPORATE_EASE }}
              className="mt-3.5 text-[clamp(1.75rem,8vw,3.15rem)] leading-[1.15] font-extrabold tracking-tight text-[#092B59] sm:mt-5"
            >
              <span className="block">Building Digital Experiences.</span>
              <span className="block">
                <AnimatedGradientText>
                  Engineering Intelligent Solutions.
                </AnimatedGradientText>
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0.94, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: 0.04, ease: CORPORATE_EASE }}
              className="mt-3 max-w-xl text-sm leading-relaxed text-[#60738D] sm:mt-5 sm:text-lg"
            >
              {COMPANY_INFO.heroDescription}
            </motion.p>

            <motion.div
              initial={{ opacity: 0.94, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, delay: 0.06, ease: CORPORATE_EASE }}
              className="mt-5 grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-2 sm:mt-8 sm:flex sm:flex-row sm:items-center sm:gap-3.5"
            >
              <Button
                to="/services"
                size="lg"
                magnetic
                className="w-full sm:w-auto"
                rightIcon={<ArrowRight className="h-4 w-4" />}
              >
                Explore Services
              </Button>
              <Button
                to="/our-work"
                variant="outline"
                size="lg"
                magnetic
                className="w-full sm:w-auto"
              >
                View Our Work
              </Button>
            </motion.div>

            <p className="mt-4 hidden text-xs font-semibold uppercase tracking-widest text-[#60738D] sm:block sm:mt-6">
              {COMPANY_INFO.tagline}
            </p>
          </div>

          {/* Right Visual */}
          <div className="min-w-0 lg:col-span-6">
            <HeroSolutionsIllustration />
          </div>
        </div>

        {/* Service Highlights: 3 compact rows on mobile, 4 full cards on sm+ */}
        <StaggerGrid className="mt-6 grid grid-cols-1 gap-2.5 sm:mt-12 sm:grid-cols-2 sm:gap-5 lg:mt-16 lg:grid-cols-4">
          {TECH_HIGHLIGHTS.map((item, idx) => {
            const Icon = highlightIcons[item.icon];
            return (
              <motion.div
                key={item.title}
                variants={fadeUpVariants}
                whileHover={{ y: -4 }}
                className={`group flex items-start gap-3 rounded-2xl border border-[#DCE8F7] bg-white/95 p-3.5 shadow-card transition-all duration-300 hover:border-[#2684FF] hover:shadow-card-hover sm:block sm:p-6 ${
                  idx === 3 ? 'hidden sm:block' : ''
                }`}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F1F7FF] text-[#0759D1] transition-colors duration-300 group-hover:bg-[#0759D1] group-hover:text-white sm:h-11 sm:w-11">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-[#092B59] sm:mt-4 sm:text-base">{item.title}</h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#60738D] sm:mt-2 sm:line-clamp-none sm:text-sm">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}

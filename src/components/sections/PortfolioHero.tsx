import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { BarChart3, CheckCircle2, Code2, Globe, Laptop, Layers, Sparkles } from 'lucide-react';
import agviaImg from '../../assets/portfolio/agvia.webp';
import { usePointerCapability } from '../../hooks/usePointerCapability';
import { CORPORATE_EASE } from '../animations/MotionPrimitives';

const HERO_BADGES = [
  { label: 'Real Projects', icon: Layers },
  { label: 'Live & Deployed', icon: Globe },
  { label: 'Reliable & Scalable', icon: CheckCircle2 },
  { label: 'Diverse Domains', icon: Sparkles },
];

const PORTFOLIO_STATS = [
  { target: 4, suffix: '+', label: 'Live Projects' },
  { target: 6, suffix: '+', label: 'Domains' },
  { target: 20, suffix: '+', label: 'Key Features' },
  { target: 6, suffix: '', label: 'Service Divisions' },
];

function AnimatedCount({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const { prefersReducedMotion } = usePointerCapability();
  const [count, setCount] = useState(target);

  useEffect(() => {
    if (!inView || prefersReducedMotion) {
      setCount(target);
      return;
    }

    let raf = 0;
    const duration = 650;
    const start = performance.now();

    const step = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.max(1, Math.round(eased * target)));
      if (progress < 1) {
        raf = requestAnimationFrame(step);
      }
    };

    setCount(1);
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, prefersReducedMotion, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function PortfolioHero() {
  const { prefersReducedMotion } = usePointerCapability();

  return (
    <>
      <section className="relative overflow-hidden border-b border-[#DCE8F7] bg-gradient-to-b from-[#F1F7FF] via-[#F7FAFF] to-white py-8 sm:py-14 lg:py-18">
        <div className="corporate-grid-bg pointer-events-none absolute inset-0 opacity-45" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -top-24 right-0 hidden h-80 w-80 rounded-full bg-[#2684FF]/12 blur-3xl sm:block"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="min-w-0 lg:col-span-6">
              <motion.div
                initial={{ opacity: 0.94, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, ease: CORPORATE_EASE }}
                className="inline-flex items-center gap-2 rounded-full border border-[#DCE8F7] bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0759D1] shadow-xs sm:text-xs"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#2684FF]" aria-hidden="true" />
                <span>OUR WORK / PORTFOLIO</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0.96, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, ease: CORPORATE_EASE }}
                className="mt-3.5 text-[clamp(1.75rem,8vw,3.15rem)] leading-[1.14] font-extrabold tracking-tight text-[#092B59] sm:mt-4"
              >
                Our Projects Portfolio
              </motion.h1>

              <motion.p
                initial={{ opacity: 0.94, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, delay: 0.05, ease: CORPORATE_EASE }}
                className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#60738D] sm:mt-4 sm:text-lg"
              >
                A showcase of real-world solutions we&apos;ve built for students, startups and businesses.
              </motion.p>

              {/* 4 Compact Highlight Badges */}
              <motion.div
                initial={{ opacity: 0.94, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, delay: 0.08, ease: CORPORATE_EASE }}
                className="mt-5 grid grid-cols-2 gap-2 sm:mt-6 sm:flex sm:flex-wrap sm:gap-2.5"
              >
                {HERO_BADGES.map((badge) => {
                  const Icon = badge.icon;
                  return (
                    <span
                      key={badge.label}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE8F7] bg-white/95 px-3 py-2 text-xs font-semibold text-[#092B59] shadow-2xs"
                    >
                      <Icon className="h-3.5 w-3.5 shrink-0 text-[#0759D1]" />
                      <span>{badge.label}</span>
                    </span>
                  );
                })}
              </motion.div>
            </div>

            {/* Right Visual: Laptop Display + Floating Code & Analytics Cards (compact on mobile) */}
            <div className="relative hidden min-w-0 sm:block lg:col-span-6">
              <div className="relative mx-auto max-w-[520px] py-4">
                {/* Ambient Glow */}
                <div
                  className="pointer-events-none absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(38,132,255,0.22),transparent_70%)] blur-xl"
                  aria-hidden="true"
                />

                {/* Laptop Mockup Frame */}
                <motion.div
                  initial={{ opacity: 0.94, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: CORPORATE_EASE }}
                  className="relative mx-auto w-[88%] rounded-2xl border border-[#DCE8F7] bg-white p-2.5 shadow-[0_22px_50px_-14px_rgba(9,43,89,0.2)]"
                >
                  <div className="flex items-center justify-between border-b border-[#DCE8F7] bg-[#F1F7FF] px-3 py-1.5 rounded-t-xl">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-[#092B59]/25" />
                      <span className="h-2 w-2 rounded-full bg-[#0759D1]/45" />
                      <span className="h-2 w-2 rounded-full bg-[#2684FF]/70" />
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-[#0759D1]">
                      <Laptop className="h-3 w-3" />
                      <span>portfolio-showcase.app</span>
                    </span>
                    <span className="text-[10px] font-bold text-emerald-600">LIVE</span>
                  </div>

                  <div className="relative aspect-[16/9] overflow-hidden rounded-b-xl bg-[#092B59]">
                    <img
                      src={agviaImg}
                      alt="AGVIA Live Fashion E-commerce Deployment Preview"
                      width={1200}
                      height={750}
                      loading="eager"
                      className="h-full w-full object-cover object-top"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#092B59]/45 via-transparent to-transparent" />
                  </div>
                </motion.div>

                {/* Floating Code Card (Top-Left) */}
                <motion.div
                  animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
                  transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -top-1 left-0 flex items-center gap-2 rounded-xl border border-[#DCE8F7] bg-white/95 px-3 py-2 shadow-card backdrop-blur-sm"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0759D1] text-white">
                    <Code2 className="h-4 w-4" />
                  </span>
                  <div className="font-mono text-[10px]">
                    <p className="font-bold text-[#092B59]">React • Spring Boot</p>
                    <p className="text-[#60738D]">PostgreSQL &amp; AI/RAG</p>
                  </div>
                </motion.div>

                {/* Floating Analytics Card (Bottom-Right) */}
                <motion.div
                  animate={prefersReducedMotion ? undefined : { y: [0, 6, 0] }}
                  transition={{ duration: 5.1, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -bottom-1 right-0 flex items-center gap-2.5 rounded-xl border border-[#DCE8F7] bg-white/95 px-3.5 py-2 shadow-card backdrop-blur-sm"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F1F7FF] text-[#0759D1]">
                    <BarChart3 className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-[#092B59]">4 Live Platforms</p>
                    <p className="text-[10px] text-[#60738D]">Production Deployments</p>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Project Statistics Strip */}
      <section className="bg-gradient-to-r from-[#092B59] via-[#0759D1] to-[#2684FF] py-5 text-white sm:py-7">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {PORTFOLIO_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-center backdrop-blur-xs sm:py-4"
              >
                <p className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                  <AnimatedCount target={stat.target} suffix={stat.suffix} />
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#DCE8F7] sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { ArrowRight, Bot, Code2, Compass, ShoppingBag, Target } from 'lucide-react';
import { usePointerCapability } from '../../hooks/usePointerCapability';
import { CORPORATE_EASE } from '../animations/MotionPrimitives';
import { cn } from '../../lib/utils';

type OrbitalNodeId = 'web' | 'ai' | 'ecommerce';

interface OrbitalServiceNode {
  id: OrbitalNodeId;
  title: string;
  shortLabel: string;
  summary: string;
  highlights: string[];
  link: string;
  icon: typeof Code2;
  /** Position inside a 420x420 SVG coordinate viewBox (desktop orbital diagram) */
  svgX: number;
  svgY: number;
  floatDelay: number;
}

const ORBITAL_NODES: OrbitalServiceNode[] = [
  {
    id: 'web',
    title: 'Web Development',
    shortLabel: 'Web Development',
    summary:
      'Website and full-stack solutions engineered with clean architecture, responsive UI, REST/GraphQL APIs, and scalable cloud deployments.',
    highlights: ['Business Websites', 'Full-Stack Portals', 'Custom Dashboards'],
    link: '/services/web-development',
    icon: Code2,
    svgX: 210,
    svgY: 52,
    floatDelay: 0,
  },
  {
    id: 'ai',
    title: 'AI Solutions',
    shortLabel: 'AI Solutions',
    summary:
      'Intelligent chatbots, AI applications, RAG knowledge assistants, and workflow automation built to accelerate customer support and operations.',
    highlights: ['Chatbots & RAG', 'LLM Workflows', 'Smart Automation'],
    link: '/services/ai-solutions',
    icon: Bot,
    svgX: 356,
    svgY: 294,
    floatDelay: 0.4,
  },
  {
    id: 'ecommerce',
    title: 'E-commerce',
    shortLabel: 'E-commerce',
    summary:
      'Online stores and digital commerce platforms with modern storefronts, product catalogs, payment gateways, and order management.',
    highlights: ['Online Storefronts', 'Payment Gateways', 'Order & Inventory'],
    link: '/services/ecommerce-development',
    icon: ShoppingBag,
    svgX: 64,
    svgY: 294,
    floatDelay: 0.8,
  },
];

export function VisionMissionOrbitalSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.15 });
  const hasEntered = useInView(sectionRef, { once: true, amount: 0.1 });
  const { prefersReducedMotion } = usePointerCapability();

  const [activeId, setActiveId] = useState<OrbitalNodeId>('web');
  const [hoveredId, setHoveredId] = useState<OrbitalNodeId | null>(null);

  const emphasizedId = hoveredId ?? activeId;
  const activeNode =
    ORBITAL_NODES.find((node) => node.id === activeId) ?? ORBITAL_NODES[0];

  const shouldAnimateContinuous = isInView && !prefersReducedMotion;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="vision-mission-orbital-heading"
      className="relative overflow-hidden border-b border-[#DCE8F7] bg-white py-10 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Side: Staggered Vision & Mission Copy */}
          <div className="min-w-0 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0.94, y: 10 }}
              animate={hasEntered ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.32, ease: CORPORATE_EASE }}
            >
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE8F7] bg-[#F1F7FF] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0759D1] sm:text-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2684FF]" aria-hidden="true" />
                <span>Purpose &amp; Engineering Core</span>
              </span>

              <h2
                id="vision-mission-orbital-heading"
                className="mt-3 text-[clamp(1.45rem,6vw,2.35rem)] leading-[1.18] font-extrabold tracking-tight text-[#092B59] sm:mt-4"
              >
                Connected Vision, Mission &amp; Digital Capabilities
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#60738D] sm:mt-3 sm:text-base">
                Every solution at VM Nexora Solutions orbits around reliable architecture, clear business utility, and responsive user experiences across Web, AI, and Digital Commerce.
              </p>
            </motion.div>

            {/* Concise Always-Visible Vision & Mission Blocks */}
            <div className="mt-5 grid grid-cols-1 gap-3 sm:mt-7 sm:grid-cols-2 sm:gap-4">
              <motion.div
                initial={{ opacity: 0.92, y: 12 }}
                animate={hasEntered ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 0.35, delay: 0.08, ease: CORPORATE_EASE }}
                className="rounded-2xl border border-[#DCE8F7] bg-[#F1F7FF]/55 p-4 sm:p-5"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0759D1]">
                  <Compass className="h-4 w-4" />
                  <span>Our Vision</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#102A50] sm:text-sm">
                  To empower startups, enterprises, and students with intelligent digital products that bridge modern engineering and practical impact.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0.92, y: 12 }}
                animate={hasEntered ? { opacity: 1, y: 0 } : undefined}
                transition={{ duration: 0.35, delay: 0.16, ease: CORPORATE_EASE }}
                className="rounded-2xl border border-[#DCE8F7] bg-white p-4 shadow-xs sm:p-5"
              >
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0759D1]">
                  <Target className="h-4 w-4" />
                  <span>Our Mission</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#102A50] sm:text-sm">
                  To engineer fast web platforms, high-converting e-commerce stores, and AI automation with transparent scope and dependable support.
                </p>
              </motion.div>
            </div>

            {/* Active Node Detail Panel (Visible on both Desktop & Mobile without forcing clicks) */}
            <div className="mt-4 sm:mt-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeNode.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="rounded-2xl border border-[#2684FF]/35 bg-gradient-to-br from-[#F1F7FF]/90 via-white to-white p-4 shadow-sm sm:p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0759D1] text-white">
                        <activeNode.icon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider text-[#2684FF]">
                          Selected Orbit Pillar
                        </p>
                        <h3 className="text-sm font-bold text-[#092B59] sm:text-base">
                          {activeNode.title}
                        </h3>
                      </div>
                    </div>

                    <Link
                      to={activeNode.link}
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[#DCE8F7] bg-white px-3 py-1 text-xs font-semibold text-[#0759D1] transition-colors hover:border-[#0759D1] hover:bg-[#F1F7FF]"
                    >
                      <span>Explore</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed text-[#60738D] sm:text-sm">
                    {activeNode.summary}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {activeNode.highlights.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-[#DCE8F7] bg-[#F1F7FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#092B59]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Right Side: Interactive Orbital Experience */}
          <div className="min-w-0 lg:col-span-6">
            {/* MOBILE COMPACT HUB + 3 SELECTABLE CONNECTED NODES (< md) */}
            <div className="md:hidden">
              <div className="rounded-2xl border border-[#DCE8F7] bg-[#F1F7FF]/45 p-4">
                <div className="flex flex-col items-center">
                  {/* Compact Central VM Badge */}
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#0759D1]/25 bg-white p-2 shadow-sm">
                    <picture>
                      <source srcSet="/Logo.webp" type="image/webp" />
                      <img
                        src="/Logo.png"
                        width={560}
                        height={186}
                        alt="VM Nexora Solutions"
                        className="h-auto w-full object-contain"
                      />
                    </picture>
                  </div>

                  {/* Subtle Thin SVG Branch Connector */}
                  <svg
                    viewBox="0 0 280 28"
                    className="h-7 w-full max-w-[260px]"
                    aria-hidden="true"
                  >
                    <path
                      d="M140 0 V14 M46 14 H234 M46 14 V28 M140 14 V28 M234 14 V28"
                      fill="none"
                      stroke="#2684FF"
                      strokeOpacity="0.45"
                      strokeWidth="1.5"
                    />
                    <circle cx="46" cy="26" r="2.5" fill="#0759D1" />
                    <circle cx="140" cy="26" r="2.5" fill="#0759D1" />
                    <circle cx="234" cy="26" r="2.5" fill="#0759D1" />
                  </svg>

                  {/* 3 Selectable Service Chips */}
                  <div className="grid w-full grid-cols-3 gap-2">
                    {ORBITAL_NODES.map((node) => {
                      const active = activeId === node.id;
                      const Icon = node.icon;
                      return (
                        <button
                          key={node.id}
                          type="button"
                          onClick={() => setActiveId(node.id)}
                          aria-pressed={active}
                          className={cn(
                            'flex min-h-[54px] flex-col items-center justify-center gap-1 rounded-xl border px-2 py-2 text-center transition-all cursor-pointer',
                            active
                              ? 'border-[#0759D1] bg-[#0759D1] text-white shadow-sm'
                              : 'border-[#DCE8F7] bg-white text-[#092B59]'
                          )}
                        >
                          <Icon className="h-4 w-4 shrink-0" />
                          <span className="text-[11px] leading-tight font-bold">
                            {node.shortLabel}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* DESKTOP & TABLET INTERACTIVE ORBITAL SVG DIAGRAM (md+) */}
            <div className="relative mx-auto hidden aspect-square w-full max-w-[440px] items-center justify-center md:flex">
              {/* Subtle Radial Glow */}
              <div
                className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(38,132,255,0.14)_0%,rgba(241,247,255,0.45)_55%,transparent_72%)]"
                aria-hidden="true"
              />

              {/* Rotating Orbital Rings SVG */}
              <svg
                viewBox="0 0 420 420"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="orbitalStrokeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0759D1" stopOpacity="0.65" />
                    <stop offset="100%" stopColor="#2684FF" stopOpacity="0.3" />
                  </linearGradient>
                </defs>

                {/* Outer Slow Rotating Thin Ring */}
                <motion.g
                  animate={shouldAnimateContinuous ? { rotate: 360 } : undefined}
                  transition={{ duration: 46, repeat: Infinity, ease: 'linear' }}
                  style={{ originX: '210px', originY: '210px' }}
                >
                  <circle
                    cx="210"
                    cy="210"
                    r="166"
                    fill="none"
                    stroke="url(#orbitalStrokeGrad)"
                    strokeWidth="1.25"
                    strokeDasharray="6 6"
                  />
                  <circle cx="210" cy="44" r="3.5" fill="#2684FF" opacity="0.65" />
                  <circle cx="376" cy="210" r="3" fill="#0759D1" opacity="0.45" />
                </motion.g>

                {/* Inner Counter-Rotating Ring */}
                <motion.g
                  animate={shouldAnimateContinuous ? { rotate: -360 } : undefined}
                  transition={{ duration: 36, repeat: Infinity, ease: 'linear' }}
                  style={{ originX: '210px', originY: '210px' }}
                >
                  <circle
                    cx="210"
                    cy="210"
                    r="112"
                    fill="none"
                    stroke="#0759D1"
                    strokeOpacity="0.16"
                    strokeWidth="1.25"
                  />
                  <circle cx="98" cy="210" r="3" fill="#2684FF" opacity="0.6" />
                </motion.g>

                {/* Progressive Connecting Paths from Center Hub to 3 Service Nodes */}
                {ORBITAL_NODES.map((node, index) => {
                  const isHighlighted = emphasizedId === node.id;
                  return (
                    <g key={node.id}>
                      <motion.line
                        x1="210"
                        y1="210"
                        x2={node.svgX}
                        y2={node.svgY}
                        stroke={isHighlighted ? '#0759D1' : '#2684FF'}
                        strokeWidth={isHighlighted ? 2.6 : 1.4}
                        strokeOpacity={isHighlighted ? 0.92 : 0.38}
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={hasEntered ? { pathLength: 1, opacity: 1 } : undefined}
                        transition={{ duration: 0.65, delay: 0.15 + index * 0.12, ease: 'easeOut' }}
                      />
                      {/* Glowing Node Anchor Marker */}
                      <motion.circle
                        cx={(210 + node.svgX) / 2}
                        cy={(210 + node.svgY) / 2}
                        r={isHighlighted ? 4.5 : 3}
                        fill={isHighlighted ? '#0759D1' : '#2684FF'}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={hasEntered ? { scale: 1, opacity: isHighlighted ? 1 : 0.65 } : undefined}
                        transition={{ duration: 0.35, delay: 0.4 + index * 0.1 }}
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Central Circular VM Nexora Logo Hub */}
              <motion.div
                initial={{ scale: 0.72, opacity: 0 }}
                animate={hasEntered ? { scale: 1, opacity: 1 } : undefined}
                transition={{ duration: 0.5, ease: CORPORATE_EASE }}
                className="relative z-10 flex h-28 w-28 flex-col items-center justify-center rounded-full border-2 border-[#0759D1]/20 bg-white p-3.5 shadow-[0_18px_42px_-12px_rgba(7,89,209,0.28)] ring-8 ring-[#F1F7FF]"
              >
                <picture>
                  <source srcSet="/Logo.webp" type="image/webp" />
                  <img
                    src="/Logo.png"
                    width={560}
                    height={186}
                    alt="VM Nexora Solutions Symbol"
                    className="h-auto w-20 object-contain"
                  />
                </picture>
              </motion.div>

              {/* Three Orbiting Interactive Service Nodes */}
              {ORBITAL_NODES.map((node, index) => {
                const isSelected = activeId === node.id;
                const isEmphasized = emphasizedId === node.id;
                const Icon = node.icon;

                const posStyle = {
                  left: `${(node.svgX / 420) * 100}%`,
                  top: `${(node.svgY / 420) * 100}%`,
                };

                return (
                  <motion.div
                    key={node.id}
                    style={posStyle}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={
                      hasEntered
                        ? shouldAnimateContinuous
                          ? { opacity: 1, scale: 1, y: [0, -5, 0] }
                          : { opacity: 1, scale: 1, y: 0 }
                        : undefined
                    }
                    transition={{
                      opacity: { duration: 0.35, delay: 0.25 + index * 0.14 },
                      scale: { duration: 0.35, delay: 0.25 + index * 0.14 },
                      y: {
                        duration: 4.2,
                        delay: node.floatDelay,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      },
                    }}
                    className="absolute z-20 -translate-x-1/2 -translate-y-1/2"
                  >
                    <button
                      type="button"
                      onClick={() => setActiveId(node.id)}
                      onMouseEnter={() => setHoveredId(node.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      aria-pressed={isSelected}
                      className={cn(
                        'group flex items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 shadow-card transition-all duration-200 whitespace-nowrap cursor-pointer',
                        isSelected
                          ? 'border-[#0759D1] bg-[#0759D1] text-white shadow-[0_12px_28px_-8px_rgba(7,89,209,0.5)]'
                          : isEmphasized
                            ? 'border-[#2684FF] bg-white text-[#0759D1] ring-4 ring-[#2684FF]/15'
                            : 'border-[#DCE8F7] bg-white/95 text-[#092B59] hover:border-[#2684FF]'
                      )}
                    >
                      <span
                        className={cn(
                          'flex h-8 w-8 shrink-0 items-center justify-center rounded-xl transition-colors',
                          isSelected
                            ? 'bg-white/20 text-white'
                            : 'bg-[#F1F7FF] text-[#0759D1]'
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <div className="text-left">
                        <span className="block text-xs font-bold leading-tight">
                          {node.title}
                        </span>
                        <span
                          className={cn(
                            'block text-[10px] font-medium',
                            isSelected ? 'text-[#DCE8F7]' : 'text-[#60738D]'
                          )}
                        >
                          0{index + 1} • Tap to view
                        </span>
                      </div>
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import {
  ArrowRight,
  Bot,
  Cloud,
  Code2,
  ShoppingBag,
  Smartphone,
} from 'lucide-react';
import { usePointerCapability } from '../../hooks/usePointerCapability';
import { CORPORATE_EASE } from '../animations/MotionPrimitives';
import { cn } from '../../lib/utils';

interface JourneyNode {
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  technologies: string[];
  link: string;
  icon: typeof Code2;
  /** X coordinate in desktop zigzag SVG (0..1000) */
  svgX: number;
  /** Y coordinate in desktop zigzag SVG (0..180) */
  svgY: number;
}

const JOURNEY_NODES: JourneyNode[] = [
  {
    number: '01',
    title: 'Web Development',
    shortTitle: 'Web Dev',
    description:
      'Responsive business websites, full-stack portals, and fast type-safe web architectures built for modern conversion.',
    technologies: ['React', 'Next.js', 'TypeScript', 'Node.js'],
    link: '/services/web-development',
    icon: Code2,
    svgX: 90,
    svgY: 50,
  },
  {
    number: '02',
    title: 'AI & Machine Learning',
    shortTitle: 'AI & ML',
    description:
      'Custom chatbots, LLM workflows, document search (RAG), and automation tailored for real operational needs.',
    technologies: ['Python', 'Machine Learning', 'LLMs', 'RAG'],
    link: '/services/ai-solutions',
    icon: Bot,
    svgX: 295,
    svgY: 130,
  },
  {
    number: '03',
    title: 'E-commerce',
    shortTitle: 'E-commerce',
    description:
      'Custom storefronts, product catalogs, checkout flows, and inventory APIs engineered for reliable digital commerce.',
    technologies: ['React', 'Spring Boot', 'PostgreSQL', 'Payment Integrations'],
    link: '/services/ecommerce-development',
    icon: ShoppingBag,
    svgX: 500,
    svgY: 50,
  },
  {
    number: '04',
    title: 'Mobile Applications',
    shortTitle: 'Mobile Apps',
    description:
      'Cross-platform and Android applications connected to secure cloud backends and clean mobile-first interfaces.',
    technologies: ['Android', 'React Native', 'API Integration'],
    link: '/services/mobile-app-development',
    icon: Smartphone,
    svgX: 705,
    svgY: 130,
  },
  {
    number: '05',
    title: 'Cloud & DevOps',
    shortTitle: 'Cloud & DevOps',
    description:
      'Automated builds, containerized deployments, scalable hosting, and reliable SSL/edge delivery pipelines.',
    technologies: ['AWS', 'Docker', 'CI/CD', 'Vercel'],
    link: '/services/custom-software',
    icon: Cloud,
    svgX: 910,
    svgY: 50,
  },
];

const MARQUEE_ITEMS = [
  'React',
  'Next.js',
  'TypeScript',
  'Node.js',
  'Python',
  'LLMs & RAG',
  'Spring Boot',
  'PostgreSQL',
  'React Native',
  'Android',
  'AWS',
  'Docker',
  'CI/CD',
  'Vercel',
];

export function TechnologyJourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: false, amount: 0.1 });
  const hasEntered = useInView(sectionRef, { once: true, amount: 0.12 });
  const { prefersReducedMotion } = usePointerCapability();

  const [activeIndex, setActiveIndex] = useState(0);
  const activeNode = JOURNEY_NODES[activeIndex];

  return (
    <section
      ref={sectionRef}
      aria-labelledby="tech-journey-heading"
      className="border-b border-[#DCE8F7] bg-[#F1F7FF]/40 py-10 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0.94, y: 10 }}
          animate={hasEntered ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.3, ease: CORPORATE_EASE }}
          className="flex flex-col justify-between gap-3 md:flex-row md:items-end"
        >
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DCE8F7] bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0759D1] sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#2684FF]" aria-hidden="true" />
              <span>Technology Journey</span>
            </span>
            <h2
              id="tech-journey-heading"
              className="mt-2.5 text-[clamp(1.45rem,6vw,2.25rem)] leading-[1.18] font-extrabold tracking-tight text-[#092B59] sm:mt-3"
            >
              Our End-to-End Engineering Stack
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#60738D] sm:mt-2 sm:text-base">
              Select any stage along our technology path to inspect the genuinely supported tools behind our builds.
            </p>
          </div>

          <Link
            to="/services"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0759D1] hover:underline sm:text-sm"
          >
            <span>Explore Services</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </motion.div>

        {/* DESKTOP ZIGZAG SVG PATH TIMELINE (md+) */}
        <div className="mt-8 hidden md:block">
          <div className="relative rounded-3xl border border-[#DCE8F7] bg-white p-6 shadow-card lg:p-8">
            <div className="relative h-[220px] w-full">
              {/* Zigzag Connecting Line SVG */}
              <svg
                viewBox="0 0 1000 180"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                {/* Faint Base Track */}
                <path
                  d="M 90 50 L 295 130 L 500 50 L 705 130 L 910 50"
                  fill="none"
                  stroke="#DCE8F7"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Progressive Animated Draw Track */}
                <motion.path
                  d="M 90 50 L 295 130 L 500 50 L 705 130 L 910 50"
                  fill="none"
                  stroke="#0759D1"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={hasEntered ? { pathLength: 1 } : undefined}
                  transition={{ duration: 0.65, ease: 'easeInOut' }}
                />
              </svg>

              {/* 5 Positioned Circular Nodes */}
              {JOURNEY_NODES.map((node, index) => {
                const active = activeIndex === index;
                const Icon = node.icon;
                const isTopNode = node.svgY < 90;

                return (
                  <motion.div
                    key={node.number}
                    initial={{ opacity: 0, scale: 0.75 }}
                    animate={hasEntered ? { opacity: 1, scale: 1 } : undefined}
                    transition={{
                      duration: 0.28,
                      delay: 0.06 + index * 0.07,
                      ease: CORPORATE_EASE,
                    }}
                    style={{
                      left: `${(node.svgX / 1000) * 100}%`,
                      top: `${(node.svgY / 180) * 100}%`,
                    }}
                    className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
                  >
                    <div className="relative flex flex-col items-center">
                      <button
                        type="button"
                        onClick={() => setActiveIndex(index)}
                        onMouseEnter={() => setActiveIndex(index)}
                        aria-pressed={active}
                        aria-label={`${node.number} ${node.title}`}
                        className={cn(
                          'flex h-14 w-14 items-center justify-center rounded-full border-2 shadow-sm transition-all duration-200 cursor-pointer',
                          active
                            ? 'scale-110 border-[#0759D1] bg-[#0759D1] text-white ring-6 ring-[#2684FF]/20'
                            : 'border-[#2684FF]/45 bg-white text-[#0759D1] hover:border-[#0759D1] hover:bg-[#F1F7FF]'
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </button>

                      {/* Positioned Node Label above or below vertex */}
                      <div
                        className={cn(
                          'pointer-events-none absolute w-36 text-center',
                          isTopNode ? 'top-16' : 'bottom-16'
                        )}
                      >
                        <span className="font-mono text-[10px] font-bold text-[#2684FF]">
                          {node.number}
                        </span>
                        <p
                          className={cn(
                            'text-xs font-bold leading-tight transition-colors',
                            active ? 'text-[#0759D1]' : 'text-[#092B59]'
                          )}
                        >
                          {node.title}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Compact Technology Information Panel */}
            <div className="mt-6 border-t border-[#DCE8F7] pt-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeNode.number}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.22 }}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-[#DCE8F7] bg-[#F1F7FF]/60 p-5 lg:flex-row lg:items-center"
                >
                  <div className="max-w-xl">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-[#0759D1] px-2 py-0.5 font-mono text-xs font-bold text-white">
                        {activeNode.number}
                      </span>
                      <h3 className="text-lg font-bold text-[#092B59]">
                        {activeNode.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#60738D]">
                      {activeNode.description}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-3 lg:items-end">
                    <div className="flex flex-wrap gap-2">
                      {activeNode.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-[#DCE8F7] bg-white px-3 py-1 text-xs font-semibold text-[#092B59] shadow-2xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <Link
                      to={activeNode.link}
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0759D1] hover:underline"
                    >
                      <span>View {activeNode.shortTitle} Solutions</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* MOBILE COMPACT VERTICAL TIMELINE (< md) */}
        <div className="mt-5 md:hidden">
          <div className="rounded-2xl border border-[#DCE8F7] bg-white p-4 shadow-card">
            <div className="relative space-y-2.5 pl-6">
              {/* Vertical Connecting Line */}
              <div
                className="absolute top-3 bottom-3 left-[11px] w-0.5 bg-[#DCE8F7]"
                aria-hidden="true"
              />

              {JOURNEY_NODES.map((node, index) => {
                const active = activeIndex === index;
                const Icon = node.icon;

                return (
                  <div key={node.number} className="relative">
                    {/* Circular Marker */}
                    <span
                      className={cn(
                        'absolute top-3 -left-6 flex h-6 w-6 items-center justify-center rounded-full border text-[10px] font-bold transition-colors',
                        active
                          ? 'border-[#0759D1] bg-[#0759D1] text-white'
                          : 'border-[#2684FF]/50 bg-white text-[#0759D1]'
                      )}
                    >
                      {index + 1}
                    </span>

                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-expanded={active}
                      className={cn(
                        'flex min-h-[46px] w-full items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left transition-colors cursor-pointer',
                        active
                          ? 'border-[#0759D1] bg-[#F1F7FF]/75'
                          : 'border-[#DCE8F7] bg-white'
                      )}
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <Icon
                          className={cn(
                            'h-4 w-4 shrink-0',
                            active ? 'text-[#0759D1]' : 'text-[#60738D]'
                          )}
                        />
                        <span className="truncate text-xs font-bold text-[#092B59]">
                          {node.title}
                        </span>
                      </div>
                      <span className="shrink-0 font-mono text-[10px] font-bold text-[#0759D1]">
                        {node.technologies.length} tools
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {active ? (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-1.5 rounded-xl border border-[#DCE8F7] bg-[#F1F7FF]/55 p-3">
                            <p className="text-xs leading-relaxed text-[#60738D]">
                              {node.description}
                            </p>
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {node.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className="rounded-md border border-[#DCE8F7] bg-white px-2 py-0.5 text-[11px] font-semibold text-[#092B59]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Scrolling Technology Marquee Strip */}
        <div className="mt-5 sm:mt-8">
          <div className="vm-marquee-wrapper relative overflow-hidden rounded-2xl border border-[#DCE8F7] bg-white py-3 shadow-2xs sm:py-3.5">
            <div
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white to-transparent sm:w-14"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white to-transparent sm:w-14"
              aria-hidden="true"
            />

            <div
              className="vm-marquee-track flex w-max items-center gap-3 px-4"
              style={
                !isInView || prefersReducedMotion
                  ? { animationPlayState: 'paused' }
                  : undefined
              }
            >
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#DCE8F7] bg-[#F1F7FF] px-3.5 py-1 text-xs font-semibold text-[#092B59]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2684FF]" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

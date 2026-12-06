import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  BookOpen,
  Check,
  CheckCircle2,
  Laptop,
  MessageSquare,
  Rocket,
} from 'lucide-react';
import { HOW_IT_WORKS_STEPS } from '../../data/timeline';
import { CORPORATE_EASE } from '../animations/MotionPrimitives';

const stepIcons = {
  'message-square': MessageSquare,
  laptop: Laptop,
  'book-open': BookOpen,
  rocket: Rocket,
  'check-circle': CheckCircle2,
};

export function TimelineSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={containerRef} className="relative mx-auto max-w-4xl">
      {/* Static Background Track */}
      <div
        className="absolute top-6 bottom-6 left-6 w-0.5 bg-[#DCE8F7] md:left-1/2 md:-translate-x-1/2"
        aria-hidden="true"
      />

      {/* Animated Scroll Progress Line */}
      <motion.div
        style={{ scaleY: lineScaleY, originY: 0 }}
        className="absolute top-6 bottom-6 left-6 w-0.5 bg-gradient-to-b from-[#2684FF] via-[#0759D1] to-[#092B59] md:left-1/2 md:-translate-x-1/2"
        aria-hidden="true"
      />

      <div className="space-y-10 sm:space-y-12">
        {HOW_IT_WORKS_STEPS.map((item, index) => {
          const Icon = stepIcons[item.iconName];
          const isEven = index % 2 === 0;

          return (
            <motion.div
              key={item.step}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.06, ease: CORPORATE_EASE }}
              className="relative flex items-start md:items-center"
            >
              {/* Center / Left Node Icon */}
              <motion.div
                whileHover={{ scale: 1.12, rotate: 4 }}
                transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                className="absolute left-0 z-10 flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#0759D1] bg-white text-[#0759D1] shadow-md md:left-1/2 md:-translate-x-1/2"
              >
                <Icon className="h-5 w-5" />
              </motion.div>

              {/* Card Container alternating on desktop */}
              <div
                className={`pl-16 w-full md:pl-0 md:w-[calc(50%-2.75rem)] ${
                  isEven ? 'md:mr-auto md:pr-2' : 'md:ml-auto md:pl-2'
                }`}
              >
                <div className="group rounded-2xl border border-[#DCE8F7] bg-white p-6 shadow-card transition-all duration-300 hover:border-[#2684FF] hover:shadow-card-hover">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-[#F1F7FF] px-2.5 py-1 font-mono text-xs font-bold text-[#0759D1]">
                      STEP {item.step}
                    </span>
                    <span className="h-2 w-2 rounded-full bg-[#2684FF]" aria-hidden="true" />
                  </div>

                  <h3 className="mt-3 text-xl font-bold text-[#092B59]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#60738D]">{item.summary}</p>

                  <ul className="mt-4 space-y-2 border-t border-[#DCE8F7] pt-4">
                    {item.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-2 text-xs font-medium text-[#102A50] sm:text-sm"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0759D1]" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

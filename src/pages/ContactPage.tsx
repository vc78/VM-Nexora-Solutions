import { motion } from 'framer-motion';
import { MapPin, MessageCircle, Phone, Clock } from 'lucide-react';
import { COMPANY_INFO, CONTACTS } from '../data/site';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { findSeoRoute } from '../data/seoRoutes';
import { usePointerCapability } from '../hooks/usePointerCapability';
import { PageTransition, ScrollReveal } from '../components/animations/MotionPrimitives';
import { PageHeader } from '../components/sections/PageHeader';
import { EnquiryForm } from '../components/forms/EnquiryForm';

export function ContactPage() {
  const { prefersReducedMotion } = usePointerCapability();
  const seo = findSeoRoute('/contact');
  useDocumentMeta({
    title: seo?.title ?? 'Contact VM Nexora Solutions | Hyderabad',
    description:
      seo?.description ??
      'Get a free consultation or custom quote from VM Nexora Solutions in Hyderabad for web & e-commerce development, mobile apps, AI solutions, digital marketing, custom software, or academic projects.',
    canonicalPath: '/contact',
    jsonLd: seo?.jsonLd,
  });

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Contact & Consultation"
        title="Connect With VM Nexora Solutions — Hyderabad"
        description="Speak directly with our team about your website, e-commerce store, mobile app, AI solution, digital marketing, or academic project—or prepare your consultation brief below to send directly via WhatsApp."
      />

      <section className="relative overflow-hidden py-8 sm:py-16 lg:py-20">
        {/* Animated Gradient Background (Desktop/Tablet only) */}
        {!prefersReducedMotion ? (
          <motion.div
            animate={{ x: [0, 20, 0], y: [0, -16, 0] }}
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -top-24 right-0 hidden h-80 w-80 rounded-full bg-[#2684FF]/10 blur-3xl md:block"
            aria-hidden="true"
          />
        ) : null}
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:gap-10 lg:grid-cols-12">
            {/* Left Column: Compact Contact Rows on Mobile + Full Cards on Desktop */}
            <div className="space-y-4 sm:space-y-6 lg:col-span-5">
              <ScrollReveal>
                <div className="rounded-2xl border border-[#DCE8F7] bg-[#F1F7FF]/65 p-4 shadow-card backdrop-blur-sm sm:rounded-3xl sm:p-7">
                  <h2 className="text-lg font-bold text-[#092B59] sm:text-xl">
                    Direct Team Contacts
                  </h2>
                  <p className="mt-1 text-xs text-[#60738D] sm:text-sm">
                    Tap any contact to call directly or chat on WhatsApp.
                  </p>

                  <div className="mt-3.5 space-y-2.5 sm:mt-5 sm:space-y-3.5">
                    {CONTACTS.map((person, index) => (
                      <motion.div
                        key={person.id}
                        whileHover={{ y: -2 }}
                        transition={{ duration: 0.2 }}
                        className="rounded-xl border border-[#DCE8F7] bg-white p-3 shadow-xs transition-all hover:border-[#2684FF] hover:shadow-card sm:rounded-2xl sm:p-4"
                      >
                        <div className="flex items-center justify-between gap-2.5">
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="font-mono text-[10px] font-bold text-[#2684FF] sm:text-[11px]">
                                0{index + 1}
                              </span>
                              <h3 className="truncate text-sm font-bold text-[#092B59] sm:text-base">
                                {person.name}
                              </h3>
                            </div>
                            <p className="mt-0.5 font-mono text-xs font-semibold text-[#0759D1]">
                              +91 {person.phone}
                            </p>
                          </div>

                          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                            <a
                              href={`tel:+91${person.phone}`}
                              aria-label={`Call ${person.name}`}
                              className="inline-flex min-h-[42px] items-center justify-center gap-1 rounded-xl border border-[#DCE8F7] bg-[#F1F7FF]/60 px-2.5 py-2 text-xs font-semibold text-[#092B59] transition-colors hover:border-[#0759D1] hover:bg-white sm:px-3"
                            >
                              <Phone className="h-3.5 w-3.5 text-[#0759D1]" />
                              <span className="hidden min-[400px]:inline">Call</span>
                            </a>
                            <a
                              href={person.whatsappUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`WhatsApp ${person.name}`}
                              className="inline-flex min-h-[42px] items-center justify-center gap-1 rounded-xl bg-[#0759D1] px-2.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#092B59] sm:px-3"
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                              <span>WhatsApp</span>
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.05}>
                <div className="rounded-2xl border border-[#DCE8F7] bg-white p-4 shadow-card sm:rounded-3xl sm:p-7">
                  <div className="flex items-start gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F1F7FF] text-[#0759D1] sm:h-11 sm:w-11">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#092B59] sm:text-base">
                        Headquarters
                      </h3>
                      <p className="mt-0.5 text-xs font-medium text-[#102A50] sm:mt-1 sm:text-sm">
                        {COMPANY_INFO.locationFull}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3.5 flex items-start gap-3 border-t border-[#DCE8F7] pt-3.5 sm:mt-5 sm:pt-5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F1F7FF] text-[#0759D1] sm:h-11 sm:w-11">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[#092B59] sm:text-base">
                        Consultation &amp; Scoping
                      </h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#60738D] sm:mt-1">
                        Free initial consultation for commercial builds or fixed academic packages.
                      </p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Column: Unified Enquiry Form */}
            <div className="lg:col-span-7">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

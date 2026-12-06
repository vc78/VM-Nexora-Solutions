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

      <section className="relative overflow-hidden py-14 sm:py-20">
        {/* Animated Gradient Background */}
        {!prefersReducedMotion ? (
          <motion.div
            animate={{ x: [0, 20, 0], y: [0, -16, 0] }}
            transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#2684FF]/10 blur-3xl"
            aria-hidden="true"
          />
        ) : null}
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Column: Direct Contacts & Location */}
            <div className="space-y-6 lg:col-span-5">
              <ScrollReveal>
                <div className="rounded-3xl border border-[#DCE8F7] bg-[#F1F7FF]/65 p-6 shadow-card backdrop-blur-sm sm:p-7">
                  <h2 className="text-xl font-bold text-[#092B59]">
                    Direct Team Contacts
                  </h2>
                  <p className="mt-1.5 text-sm text-[#60738D]">
                    Tap any number to call directly or start an instant WhatsApp conversation.
                  </p>

                  <div className="mt-5 space-y-3.5">
                    {CONTACTS.map((person, index) => (
                      <motion.div
                        key={person.id}
                        whileHover={{ y: -3, scale: 1.01 }}
                        transition={{ duration: 0.2 }}
                        className="rounded-2xl border border-[#DCE8F7] bg-white p-4 shadow-sm transition-all hover:border-[#2684FF] hover:shadow-card"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <span className="font-mono text-[11px] font-bold text-[#2684FF]">
                              0{index + 1}
                            </span>
                            <h3 className="text-base font-bold text-[#092B59]">
                              {person.name}
                            </h3>
                            <p className="text-xs text-[#60738D]">{person.role}</p>
                          </div>
                          <span className="rounded-lg bg-[#F1F7FF] px-2.5 py-1 font-mono text-xs font-bold text-[#0759D1]">
                            {person.phone}
                          </span>
                        </div>

                        <div className="mt-3.5 grid grid-cols-1 gap-2 min-[380px]:grid-cols-2">
                          <a
                            href={`tel:+91${person.phone}`}
                            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#DCE8F7] bg-white px-3 py-2 text-xs font-semibold text-[#092B59] transition-colors hover:border-[#0759D1] hover:bg-[#F1F7FF]"
                          >
                            <Phone className="h-3.5 w-3.5 text-[#0759D1]" />
                            <span>Call {person.phone}</span>
                          </a>
                          <a
                            href={person.whatsappUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#0759D1] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#092B59]"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                            <span>WhatsApp</span>
                          </a>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.08}>
                <div className="rounded-3xl border border-[#DCE8F7] bg-white p-6 shadow-card sm:p-7">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F1F7FF] text-[#0759D1]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#092B59]">
                        Headquarters
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#102A50]">
                        {COMPANY_INFO.locationFull}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#60738D]">
                        Supporting startups, retail &amp; commercial businesses, and university students across Hyderabad, Telangana, and remote engagements.
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex items-start gap-3.5 border-t border-[#DCE8F7] pt-5">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F1F7FF] text-[#0759D1]">
                      <Clock className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#092B59]">
                        Consultation &amp; Scoping
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#60738D]">
                        Free initial consultation to clarify features, architecture, custom quotes for commercial builds, or fixed packages for academic projects.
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

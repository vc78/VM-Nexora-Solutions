import { useState, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_INFO, CONTACTS, FOOTER_NAV_ITEMS } from '../../data/site';
import { SERVICES } from '../../data/services';
import { BrandLogo } from '../common/BrandLogo';
import { cn } from '../../lib/utils';

type FooterSectionKey = 'company' | 'services' | 'contacts';

function FooterAccordionBlock({
  title,
  isOpen,
  onToggle,
  children,
}: {
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  children: ReactNode;
}) {
  return (
    <div className="border-b border-white/10 md:border-b-0">
      {/* Mobile Accordion Header */}
      <button
        type="button"
        onClick={onToggle}
        className="flex min-h-[48px] w-full items-center justify-between py-3 text-left md:hidden cursor-pointer"
        aria-expanded={isOpen}
      >
        <span className="text-xs font-semibold uppercase tracking-wider text-white">
          {title}
        </span>
        <ChevronDown
          className={cn(
            'h-4 w-4 text-[#7BB8FF] transition-transform duration-200',
            isOpen ? 'rotate-180' : ''
          )}
        />
      </button>

      {/* Desktop Static Heading */}
      <h3 className="hidden text-sm font-semibold uppercase tracking-wider text-white md:block">
        {title}
      </h3>

      {/* Mobile Collapsible Content */}
      <AnimatePresence initial={false}>
        {isOpen ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden md:hidden"
          >
            <div className="pb-4">{children}</div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Desktop Always Visible Content */}
      <div className="hidden md:block">{children}</div>
    </div>
  );
}

export function Footer() {
  const [openSection, setOpenSection] = useState<FooterSectionKey | null>(null);

  const toggle = (key: FooterSectionKey) => {
    setOpenSection((prev) => (prev === key ? null : key));
  };

  return (
    <footer className="border-t border-[#092B59]/10 bg-[#092B59] text-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 md:py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-10 lg:grid-cols-12">
          <div className="pb-2 md:pb-0 lg:col-span-4">
            <BrandLogo variant="inverted" size="md" />
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-[#C7DCF7] sm:mt-5 sm:text-sm">
              {COMPANY_INFO.supportingStatement}
            </p>
            <p className="mt-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#7BB8FF] sm:mt-4 sm:text-xs">
              {COMPANY_INFO.tagline}
            </p>
            <div className="mt-3.5 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-[#DCE8F7] sm:mt-5 sm:px-3.5 sm:py-2 sm:text-sm">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#2684FF] sm:h-4 sm:w-4" />
              <span>{COMPANY_INFO.locationFull}</span>
            </div>
          </div>

          <div className="lg:col-span-2">
            <FooterAccordionBlock
              title="Company"
              isOpen={openSection === 'company'}
              onToggle={() => toggle('company')}
            >
              <ul className="mt-1 space-y-2 md:mt-4 md:space-y-2.5">
                {FOOTER_NAV_ITEMS.map((item) => (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className="inline-block py-1 text-sm text-[#C7DCF7] transition-colors hover:text-white md:py-0"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </FooterAccordionBlock>
          </div>

          <div className="lg:col-span-3">
            <FooterAccordionBlock
              title="Service Divisions"
              isOpen={openSection === 'services'}
              onToggle={() => toggle('services')}
            >
              <ul className="mt-1 space-y-2 md:mt-4 md:space-y-2.5">
                {SERVICES.map((service) => (
                  <li key={service.id}>
                    <Link
                      to={`/services#${service.id}`}
                      className="inline-block py-1 text-sm text-[#C7DCF7] transition-colors hover:text-white md:py-0"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </FooterAccordionBlock>
          </div>

          <div className="lg:col-span-3">
            <FooterAccordionBlock
              title="Direct Contact"
              isOpen={openSection === 'contacts'}
              onToggle={() => toggle('contacts')}
            >
              <ul className="mt-2 space-y-2.5 md:mt-4 md:space-y-3">
                {CONTACTS.map((person) => (
                  <li
                    key={person.id}
                    className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">{person.name}</p>
                      <a
                        href={`tel:+91${person.phone}`}
                        className="inline-flex items-center gap-1.5 text-xs text-[#C7DCF7] transition-colors hover:text-white"
                      >
                        <Phone className="h-3 w-3 text-[#2684FF]" />
                        {person.phone}
                      </a>
                    </div>
                    <a
                      href={person.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1 rounded-lg bg-[#0759D1] px-2.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#2684FF]"
                      aria-label={`Chat with ${person.name} on WhatsApp`}
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      <span>WhatsApp</span>
                    </a>
                  </li>
                ))}
              </ul>
            </FooterAccordionBlock>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2.5 border-t border-white/15 pt-5 text-center text-xs text-[#9EC5F8] sm:mt-10 sm:flex-row sm:pt-7 sm:text-left">
          <p>
            © {COMPANY_INFO.copyrightYear} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p>
            IT Solutions, Software, E-Commerce, Mobile Apps, AI &amp; Academic Engineering — Hyderabad, India
          </p>
        </div>
      </div>
    </footer>
  );
}

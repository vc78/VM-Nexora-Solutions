import { Link } from 'react-router-dom';
import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_INFO, CONTACTS, FOOTER_NAV_ITEMS } from '../../data/site';
import { SERVICES } from '../../data/services';
import { BrandLogo } from '../common/BrandLogo';

export function Footer() {
  return (
    <footer className="border-t border-[#092B59]/10 bg-[#092B59] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandLogo variant="inverted" size="md" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#C7DCF7]">
              {COMPANY_INFO.supportingStatement}
            </p>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#7BB8FF]">
              {COMPANY_INFO.tagline}
            </p>
            <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-sm text-[#DCE8F7]">
              <MapPin className="h-4 w-4 shrink-0 text-[#2684FF]" />
              <span>{COMPANY_INFO.locationFull}</span>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <Link
                    to={item.path}
                    className="text-sm text-[#C7DCF7] transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Service Divisions
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="text-sm text-[#C7DCF7] transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Direct Contact
            </h3>
            <ul className="mt-4 space-y-3">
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
                    className="inline-flex items-center gap-1 rounded-lg bg-[#0759D1] px-2.5 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#2684FF]"
                    aria-label={`Chat with ${person.name} on WhatsApp`}
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-7 text-center text-xs text-[#9EC5F8] sm:flex-row sm:text-left">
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

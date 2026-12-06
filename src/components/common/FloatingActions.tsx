import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, MessageCircle, X, ExternalLink } from 'lucide-react';
import { CONTACTS } from '../../data/site';
import { buildWhatsAppLink } from '../../lib/whatsapp';
import { NexoraAssistant } from './NexoraAssistant';

export function FloatingActions() {
  const [showTop, setShowTop] = useState(false);
  const [whatsAppOpen, setWhatsAppOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed right-3 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex flex-col items-end gap-3 sm:right-6 sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))]">
      <AnimatePresence>
        {whatsAppOpen ? (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="w-[min(18rem,calc(100vw-1.5rem))] max-h-[70dvh] overflow-y-auto rounded-2xl border border-[#DCE8F7] bg-white p-4 shadow-card-hover"
            role="dialog"
            aria-label="WhatsApp Project Support Contacts"
          >
            <div className="flex items-start justify-between gap-2 border-b border-[#DCE8F7] pb-3">
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#092B59]">Chat on WhatsApp</p>
                <p className="text-xs text-[#60738D]">VM Nexora Solutions • Hyderabad</p>
              </div>
              <button
                type="button"
                onClick={() => setWhatsAppOpen(false)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[#60738D] transition-colors hover:bg-[#F1F7FF] hover:text-[#092B59] cursor-pointer"
                aria-label="Close WhatsApp contact menu"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="mt-3 space-y-2">
              {CONTACTS.map((person) => (
                <a
                  key={person.id}
                  href={buildWhatsAppLink(
                    person.phone,
                    'Hello VM Nexora Solutions, I would like to enquire about a project or consultation.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center justify-between rounded-xl border border-[#DCE8F7] bg-[#F1F7FF]/60 px-3 py-2 text-left transition-all hover:border-[#2684FF] hover:bg-[#F1F7FF]"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-[#092B59]">{person.name}</p>
                    <p className="text-xs text-[#60738D]">{person.phone}</p>
                  </div>
                  <ExternalLink className="h-4 w-4 shrink-0 text-[#0759D1]" />
                </a>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <div className="flex flex-col items-end gap-2.5">
        <AnimatePresence>
          {showTop ? (
            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.85, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 8 }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.94 }}
              onClick={scrollToTop}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#DCE8F7] bg-white text-[#092B59] shadow-card transition-colors hover:border-[#0759D1] hover:bg-[#F1F7FF] hover:text-[#0759D1] cursor-pointer"
              aria-label="Back to top"
            >
              <ArrowUp className="h-5 w-5" />
            </motion.button>
          ) : null}
        </AnimatePresence>

        <NexoraAssistant />

        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setWhatsAppOpen((prev) => !prev)}
          className="flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-full bg-[#0759D1] px-3.5 py-2.5 text-sm font-semibold text-white shadow-[0_12px_28px_-6px_rgba(7,89,209,0.55)] transition-colors hover:bg-[#092B59] sm:px-4 cursor-pointer"
          aria-label="Open WhatsApp project enquiry contacts"
          aria-expanded={whatsAppOpen}
        >
          <MessageCircle className="h-5 w-5 shrink-0" />
          <span className="hidden sm:inline">WhatsApp Us</span>
        </motion.button>
      </div>
    </div>
  );
}

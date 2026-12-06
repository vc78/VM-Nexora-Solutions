import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileSpreadsheet,
  Loader2,
  MessageCircle,
} from 'lucide-react';
import { SERVICES } from '../data/services';
import { PRICING_PACKAGES } from '../data/pricing';
import { CONTACTS } from '../data/site';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { findSeoRoute } from '../data/seoRoutes';
import { buildWhatsAppLink } from '../lib/whatsapp';
import { trackConversionEvent } from '../lib/analytics';
import { PageTransition } from '../components/animations/MotionPrimitives';
import { PageHeader } from '../components/sections/PageHeader';
import { Button } from '../components/common/Button';
import { cn } from '../lib/utils';

const DIVISION_MODULES: Record<string, string[]> = {
  'Academic Project Development': [
    'Complete Source Code & Setup',
    'College-Format Documentation',
    'IEEE Format Paper / Report',
    'Review PPT Presentation',
    'GitHub Repository Handover',
    'Deployment & Viva Walkthrough',
  ],
  'Web & E-commerce Development': [
    'Responsive Storefront / Business UI',
    'Product Catalog & Filtering',
    'Admin Dashboard',
    'Payment Gateway Integration',
    'Order & Inventory Management',
    'Customer Portal & Auth',
  ],
  'Mobile App Development': [
    'Android Application',
    'Cross-Platform (Android + iOS)',
    'Mobile UI/UX Design',
    'User Authentication',
    'REST API Integration',
    'Push Notifications',
  ],
  'AI & Automation Solutions': [
    'Custom AI Chatbot',
    'RAG Document Assistant',
    'LLM API Integration',
    'Workflow Automation',
    'Intelligent Recommendation Engine',
    'Analytics & Evaluation Dashboard',
  ],
  'Digital Marketing & Branding': [
    'Technical & On-Page SEO',
    'Google Business Profile Management',
    'Social Media Marketing',
    'Brand Identity & Visual Guidelines',
    'Content Marketing',
    'Website Performance Optimization',
  ],
  'Custom Software & IT Solutions': [
    'Full-Stack Custom Web Software',
    'CRM / ERP Modules',
    'Role-Based Admin Dashboards',
    'PostgreSQL / Database Architecture',
    'Custom API Development',
    'Cloud Deployment & Maintenance',
  ],
};

const TIMELINE_OPTIONS = [
  'Within 1 Week (Academic / Urgent)',
  '2–4 Weeks (Standard Build)',
  '1–2 Months (Full Product / Multi-Phase)',
  'Flexible / Need Recommendation',
];

const quoteSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.'),
  phone: z
    .string()
    .trim()
    .refine(
      (val) => {
        const d = val.replace(/\D/g, '');
        return (
          (d.length === 10 && /^[6-9]\d{9}$/.test(d)) ||
          (d.length === 12 && /^91[6-9]\d{9}$/.test(d))
        );
      },
      { message: 'Enter a valid 10-digit Indian mobile number.' }
    ),
  email: z.string().trim().email('Please enter a valid email address.'),
  organization: z.string().trim().min(2, 'Enter your business, startup, or college name.'),
  notes: z.string().trim().max(800, 'Notes must be under 800 characters.').optional(),
});

type QuoteFormValues = z.infer<typeof quoteSchema>;

export function GetQuotePage() {
  const seo = findSeoRoute('/get-a-quote');
  useDocumentMeta({
    title: seo?.title ?? 'Get a Custom Project Quote | VM Nexora Solutions',
    description:
      seo?.description ??
      'Configure your project scope across our six divisions—Academic packages (₹9,999/- & ₹14,999/-) or custom-quoted commercial software, websites, mobile apps, AI, and marketing.',
    canonicalPath: '/get-a-quote',
    jsonLd: seo?.jsonLd,
  });

  const [selectedService, setSelectedService] = useState<string>(SERVICES[1].title);
  const [selectedAcademicPkg, setSelectedAcademicPkg] = useState<string>(
    PRICING_PACKAGES[1].id
  );
  const [selectedModules, setSelectedModules] = useState<string[]>([
    'Responsive Storefront / Business UI',
    'Admin Dashboard',
  ]);
  const [timeline, setTimeline] = useState<string>(TIMELINE_OPTIONS[1]);
  const [preparedQuote, setPreparedQuote] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const isAcademic = selectedService === 'Academic Project Development';
  const availableModules = DIVISION_MODULES[selectedService] ?? [];

  const handleServiceSelect = (title: string) => {
    setSelectedService(title);
    const defaults = DIVISION_MODULES[title] ?? [];
    setSelectedModules(defaults.slice(0, 2));
    setPreparedQuote(null);
  };

  const toggleModule = (mod: string) => {
    setSelectedModules((prev) =>
      prev.includes(mod) ? prev.filter((m) => m !== mod) : [...prev, mod]
    );
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<QuoteFormValues>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      organization: '',
      notes: '',
    },
  });

  const activeAcademicPackage = PRICING_PACKAGES.find((p) => p.id === selectedAcademicPkg);

  const onSubmit = async (data: QuoteFormValues) => {
    setIsGenerating(true);
    await new Promise((r) => setTimeout(r, 250));

    const pricingLine = isAcademic && activeAcademicPackage
      ? `${activeAcademicPackage.code}: ${activeAcademicPackage.name} (${activeAcademicPackage.price})`
      : 'Request a Custom Quote (Scoped to selected modules)';

    const msg = [
      'Hello VM Nexora Solutions Team,',
      '',
      'I built a Project Quotation Request on your website:',
      `• Name: ${data.name}`,
      `• Phone: ${data.phone}`,
      `• Email: ${data.email}`,
      `• Business / College: ${data.organization}`,
      `• Service Division: ${selectedService}`,
      `• Pricing Option: ${pricingLine}`,
      `• Target Timeline: ${timeline}`,
      `• Selected Features / Modules: ${
        selectedModules.length > 0 ? selectedModules.join(', ') : 'To be discussed'
      }`,
      `• Additional Notes: ${data.notes?.trim() ? data.notes : 'None'}`,
      '',
      'Please share the detailed proposal and next steps.',
    ].join('\n');

    setPreparedQuote(msg);
    setCopied(false);
    setIsGenerating(false);
    trackConversionEvent('quotation_prepared', {
      service: selectedService,
      timeline,
    });
  };

  const handleCopy = async () => {
    if (!preparedQuote) return;
    try {
      await navigator.clipboard.writeText(preparedQuote);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const inputClass =
    'mt-1.5 w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#102A50] placeholder:text-[#60738D]/70 focus:border-[#0759D1] focus:outline-none focus:ring-2 focus:ring-[#0759D1]/15';

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Quotation Builder"
        title="Build Your Custom Project Quotation"
        description="Select your service division, pick the modules you need, and generate a structured quotation brief to review with our Hyderabad team."
      />

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Builder Steps */}
            <div className="space-y-6 lg:col-span-8">
              {/* Step 1: Service Division */}
              <div className="rounded-3xl border border-[#DCE8F7] bg-white p-6 shadow-card sm:p-7">
                <h2 className="text-lg font-bold text-[#092B59]">
                  1. Choose Service Division
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {SERVICES.map((svc) => {
                    const active = selectedService === svc.title;
                    return (
                      <button
                        key={svc.id}
                        type="button"
                        onClick={() => handleServiceSelect(svc.title)}
                        className={cn(
                          'flex flex-col items-start rounded-2xl border p-4 text-left transition-all cursor-pointer',
                          active
                            ? 'border-[#0759D1] bg-[#F1F7FF] ring-2 ring-[#0759D1]/15'
                            : 'border-[#DCE8F7] bg-white hover:border-[#2684FF]'
                        )}
                      >
                        <div className="flex w-full items-center justify-between">
                          <span className="font-mono text-[11px] font-bold text-[#2684FF]">
                            DIVISION {svc.letter}
                          </span>
                          <span className="text-[11px] font-semibold text-[#0759D1]">
                            {svc.isAcademicPricing ? '₹9,999 / ₹14,999' : 'Custom Quote'}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm font-bold text-[#092B59]">
                          {svc.title}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Academic Package Selector (Exclusive to Academic Division) */}
                {isAcademic ? (
                  <div className="mt-6 border-t border-[#DCE8F7] pt-5">
                    <h3 className="text-sm font-bold text-[#092B59]">
                      Select Academic Project Package
                    </h3>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {PRICING_PACKAGES.map((pkg) => {
                        const active = selectedAcademicPkg === pkg.id;
                        return (
                          <button
                            key={pkg.id}
                            type="button"
                            onClick={() => setSelectedAcademicPkg(pkg.id)}
                            className={cn(
                              'rounded-2xl border p-4 text-left transition-all cursor-pointer',
                              active
                                ? 'border-[#0759D1] bg-[#0759D1] text-white'
                                : 'border-[#DCE8F7] bg-[#F1F7FF]/55 text-[#092B59]'
                            )}
                          >
                            <p className={cn('font-mono text-[11px] font-bold', active ? 'text-[#DCE8F7]' : 'text-[#0759D1]')}>
                              {pkg.code}
                            </p>
                            <p className="mt-1 text-base font-bold">{pkg.name}</p>
                            <p className="mt-1 text-xl font-extrabold">{pkg.price}</p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Step 2: Modules & Timeline */}
              <div className="rounded-3xl border border-[#DCE8F7] bg-white p-6 shadow-card sm:p-7">
                <h2 className="text-lg font-bold text-[#092B59]">
                  2. Select Required Features &amp; Timeline
                </h2>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  {availableModules.map((mod) => {
                    const checked = selectedModules.includes(mod);
                    return (
                      <button
                        key={mod}
                        type="button"
                        onClick={() => toggleModule(mod)}
                        className={cn(
                          'inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer sm:text-sm',
                          checked
                            ? 'border-[#0759D1] bg-[#0759D1] text-white shadow-sm'
                            : 'border-[#DCE8F7] bg-[#F1F7FF]/55 text-[#092B59] hover:border-[#2684FF]'
                        )}
                      >
                        <CheckCircle2 className={cn('h-4 w-4', checked ? 'text-white' : 'text-[#0759D1]')} />
                        <span>{mod}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 border-t border-[#DCE8F7] pt-5">
                  <p className="text-sm font-bold text-[#092B59]">Preferred Delivery Timeline</p>
                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {TIMELINE_OPTIONS.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setTimeline(opt)}
                        className={cn(
                          'rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all cursor-pointer',
                          timeline === opt
                            ? 'border-[#0759D1] bg-[#F1F7FF] text-[#0759D1] ring-1 ring-[#0759D1]'
                            : 'border-[#DCE8F7] bg-white text-[#102A50] hover:border-[#2684FF]'
                        )}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Step 3: Contact Details */}
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="rounded-3xl border border-[#DCE8F7] bg-white p-6 shadow-card sm:p-7"
              >
                <h2 className="text-lg font-bold text-[#092B59]">
                  3. Your Details to Generate Quote Request
                </h2>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="quote-name" className="block text-sm font-semibold text-[#092B59]">
                      Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="quote-name"
                      type="text"
                      placeholder="Your full name"
                      {...register('name')}
                      className={cn(inputClass, errors.name ? 'border-red-500' : 'border-[#DCE8F7]')}
                    />
                    {errors.name ? (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                        <AlertCircle className="h-3.5 w-3.5" />
                        <span>{errors.name.message}</span>
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="quote-phone" className="block text-sm font-semibold text-[#092B59]">
                      Phone <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="quote-phone"
                      type="tel"
                      placeholder="10-digit mobile number"
                      {...register('phone')}
                      className={cn(inputClass, errors.phone ? 'border-red-500' : 'border-[#DCE8F7]')}
                    />
                    {errors.phone ? (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                        <AlertCircle className="h-3.5 w-3.5" />
                        <span>{errors.phone.message}</span>
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="quote-email" className="block text-sm font-semibold text-[#092B59]">
                      Email <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="quote-email"
                      type="email"
                      placeholder="name@company.com"
                      {...register('email')}
                      className={cn(inputClass, errors.email ? 'border-red-500' : 'border-[#DCE8F7]')}
                    />
                    {errors.email ? (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                        <AlertCircle className="h-3.5 w-3.5" />
                        <span>{errors.email.message}</span>
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label htmlFor="quote-org" className="block text-sm font-semibold text-[#092B59]">
                      Business / College Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="quote-org"
                      type="text"
                      placeholder="Company, Startup, or College"
                      {...register('organization')}
                      className={cn(inputClass, errors.organization ? 'border-red-500' : 'border-[#DCE8F7]')}
                    />
                    {errors.organization ? (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                        <AlertCircle className="h-3.5 w-3.5" />
                        <span>{errors.organization.message}</span>
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="quote-notes" className="block text-sm font-semibold text-[#092B59]">
                    Additional Project Notes (Optional)
                  </label>
                  <textarea
                    id="quote-notes"
                    rows={3}
                    placeholder="Share reference links, tech stack preferences, or special requirements..."
                    {...register('notes')}
                    className={cn(inputClass, 'border-[#DCE8F7]')}
                  />
                </div>

                <div className="mt-6">
                  <Button
                    type="submit"
                    size="lg"
                    className="w-full"
                    disabled={isGenerating}
                    leftIcon={
                      isGenerating ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <FileSpreadsheet className="h-4 w-4" />
                      )
                    }
                  >
                    {isGenerating ? 'Building Quotation...' : 'Generate Quotation & Send via WhatsApp'}
                  </Button>
                </div>

                <AnimatePresence>
                  {preparedQuote ? (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-6 rounded-2xl border border-[#2684FF] bg-[#F1F7FF] p-5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-bold text-[#092B59]">
                          Quotation Brief Ready — Send via WhatsApp
                        </h3>
                        <button
                          type="button"
                          onClick={handleCopy}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#DCE8F7] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#092B59] cursor-pointer"
                        >
                          {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                          <span>{copied ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                      <pre className="mt-3 max-h-48 overflow-y-auto whitespace-pre-wrap rounded-xl border border-[#DCE8F7] bg-white p-3 font-mono text-xs text-[#102A50]">
                        {preparedQuote}
                      </pre>
                      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {CONTACTS.map((c) => (
                          <a
                            key={c.id}
                            href={buildWhatsAppLink(c.phone, preparedQuote)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between rounded-xl border border-[#DCE8F7] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#092B59] hover:border-[#0759D1]"
                          >
                            <span>WhatsApp {c.name} ({c.phone})</span>
                            <ExternalLink className="h-3.5 w-3.5 text-[#0759D1]" />
                          </a>
                        ))}
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </form>
            </div>

            {/* Right Live Summary Sidebar */}
            <div className="lg:col-span-4">
              <div className="sticky top-24 rounded-3xl border border-[#DCE8F7] bg-gradient-to-b from-[#F1F7FF] to-white p-6 shadow-card">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#0759D1] ring-1 ring-[#DCE8F7]">
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>Live Scope Summary</span>
                </span>

                <h3 className="mt-4 text-xl font-bold text-[#092B59]">{selectedService}</h3>

                <div className="mt-4 rounded-2xl border border-[#DCE8F7] bg-white p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#60738D]">
                    Pricing Estimate
                  </p>
                  {isAcademic && activeAcademicPackage ? (
                    <div className="mt-1">
                      <p className="text-2xl font-extrabold text-[#0759D1]">
                        {activeAcademicPackage.price}
                      </p>
                      <p className="text-xs font-medium text-[#092B59]">
                        {activeAcademicPackage.code} — {activeAcademicPackage.name}
                      </p>
                    </div>
                  ) : (
                    <div className="mt-1">
                      <p className="text-xl font-extrabold text-[#0759D1]">
                        Request a Custom Quote
                      </p>
                      <p className="mt-0.5 text-xs text-[#60738D]">
                        Tailored estimate prepared from your selected features &amp; timeline.
                      </p>
                    </div>
                  )}
                </div>

                <div className="mt-4 space-y-2 border-t border-[#DCE8F7] pt-4 text-xs">
                  <p className="font-bold uppercase tracking-wider text-[#092B59]">
                    Selected Modules ({selectedModules.length})
                  </p>
                  {selectedModules.length > 0 ? (
                    <ul className="space-y-1.5">
                      {selectedModules.map((m) => (
                        <li key={m} className="flex items-start gap-2 text-[#102A50]">
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0759D1]" />
                          <span>{m}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-[#60738D]">Select modules on the left to include in your quote.</p>
                  )}
                </div>

                <div className="mt-4 border-t border-[#DCE8F7] pt-4 text-xs">
                  <p className="font-bold uppercase tracking-wider text-[#092B59]">Timeline</p>
                  <p className="mt-1 font-medium text-[#0759D1]">{timeline}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  Check,
  Copy,
  ExternalLink,
  Loader2,
  MessageCircle,
  RefreshCw,
} from 'lucide-react';
import { CONTACTS } from '../../data/site';
import { SERVICES } from '../../data/services';
import { PRICING_PACKAGES } from '../../data/pricing';
import {
  buildWhatsAppLink,
  formatWhatsAppEnquiryMessage,
  type EnquiryFormPayload,
} from '../../lib/whatsapp';
import { trackConversionEvent } from '../../lib/analytics';
import { Button } from '../common/Button';
import { cn } from '../../lib/utils';

const SERVICE_OPTIONS = SERVICES.map((s) => s.title);

const BUDGET_OPTIONS = [
  ...PRICING_PACKAGES.map((p) => `Academic — ${p.code}: ${p.name} (${p.price})`),
  'Business / Custom — Request a Custom Quote (Under ₹25,000)',
  'Business / Custom — Request a Custom Quote (₹25,000 – ₹75,000)',
  'Business / Custom — Request a Custom Quote (₹75,000+)',
  'Need Free Consultation to Estimate',
];

const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(80, 'Name must be under 80 characters.'),
  phone: z
    .string()
    .trim()
    .refine(
      (val) => {
        const digits = val.replace(/\D/g, '');
        if (digits.length === 10) return /^[6-9]\d{9}$/.test(digits);
        if (digits.length === 12 && digits.startsWith('91')) {
          return /^91[6-9]\d{9}$/.test(digits);
        }
        return false;
      },
      {
        message: 'Enter a valid 10-digit Indian mobile number (e.g., 9876543210).',
      }
    ),
  email: z
    .string()
    .trim()
    .email('Please enter a valid email address.'),
  organization: z
    .string()
    .trim()
    .min(2, 'Please enter your business, startup, or college name.')
    .max(120, 'Name must be under 120 characters.'),
  serviceRequired: z
    .string()
    .trim()
    .min(1, 'Please select a service division.'),
  budgetRange: z
    .string()
    .trim()
    .min(1, 'Please select a budget range or academic package.'),
  projectDescription: z
    .string()
    .trim()
    .min(10, 'Please describe your project goals or requirements (at least 10 characters).')
    .max(1200, 'Description must be under 1200 characters.'),
});

type EnquiryFormValues = z.infer<typeof enquirySchema>;

export function EnquiryForm() {
  const [searchParams] = useSearchParams();
  const [preparedMessage, setPreparedMessage] = useState<string | null>(null);
  const [isPreparing, setIsPreparing] = useState(false);
  const [copied, setCopied] = useState(false);

  const prefilledProject = searchParams.get('project') ?? '';
  const prefilledService = searchParams.get('service') ?? '';
  const prefilledPackage = searchParams.get('package') ?? '';

  const matchedService =
    SERVICE_OPTIONS.find((opt) =>
      opt.toLowerCase().includes(prefilledService.toLowerCase())
    ) ?? SERVICE_OPTIONS[0];

  const matchedBudget =
    BUDGET_OPTIONS.find((opt) =>
      prefilledPackage ? opt.toLowerCase().includes(prefilledPackage.toLowerCase()) : false
    ) ??
    (prefilledService && prefilledService !== 'Academic Project Development'
      ? 'Need Free Consultation to Estimate'
      : BUDGET_OPTIONS[0]);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      organization: '',
      serviceRequired: prefilledService ? matchedService : SERVICE_OPTIONS[1],
      budgetRange: matchedBudget,
      projectDescription: prefilledProject
        ? `Interested in a solution similar to: ${prefilledProject}.`
        : '',
    },
  });

  useEffect(() => {
    if (prefilledService) {
      const found = SERVICE_OPTIONS.find((opt) =>
        opt.toLowerCase().includes(prefilledService.toLowerCase())
      );
      if (found) setValue('serviceRequired', found);
    }
    if (prefilledPackage) {
      const foundBudget = BUDGET_OPTIONS.find((opt) =>
        opt.toLowerCase().includes(prefilledPackage.toLowerCase())
      );
      if (foundBudget) {
        setValue('budgetRange', foundBudget);
        setValue('serviceRequired', 'Academic Project Development');
      }
    }
    if (prefilledProject) {
      setValue(
        'projectDescription',
        `Interested in a solution similar to: ${prefilledProject}.`
      );
    }
  }, [prefilledProject, prefilledService, prefilledPackage, setValue]);

  const onSubmit = async (data: EnquiryFormValues) => {
    setIsPreparing(true);
    await new Promise((resolve) => setTimeout(resolve, 250));
    const payload: EnquiryFormPayload = data;
    const formatted = formatWhatsAppEnquiryMessage(payload);
    setPreparedMessage(formatted);
    setCopied(false);
    setIsPreparing(false);
    trackConversionEvent('service_enquiry_prepared', {
      service: data.serviceRequired,
      budget: data.budgetRange,
    });
  };

  const handleCopy = async () => {
    if (!preparedMessage) return;
    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    reset();
    setPreparedMessage(null);
    setCopied(false);
  };

  const inputBaseClass =
    'mt-1.5 w-full rounded-xl border bg-white px-4 py-2.5 text-sm text-[#102A50] placeholder:text-[#60738D]/70 transition-all duration-200 focus:border-[#0759D1] focus:outline-none focus:ring-4 focus:ring-[#0759D1]/12 focus:shadow-[0_4px_16px_-4px_rgba(7,89,209,0.18)]';

  return (
    <div className="rounded-2xl border border-[#DCE8F7] bg-white p-4 shadow-card sm:rounded-3xl sm:p-8">
      <div className="border-b border-[#DCE8F7] pb-4 sm:pb-5">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F1F7FF] px-3 py-1 text-[11px] font-semibold text-[#0759D1] sm:text-xs">
          <MessageCircle className="h-3.5 w-3.5" />
          <span>WhatsApp Consultation &amp; Quote Dispatch</span>
        </span>
        <h2 className="mt-2.5 text-lg font-bold text-[#092B59] sm:mt-3 sm:text-2xl">
          Get a Free Consultation or Project Quote
        </h2>
        <p className="mt-1 text-xs text-[#60738D] sm:mt-1.5 sm:text-sm">
          Complete this form to prepare your project brief and send via WhatsApp.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-4 space-y-3.5 sm:mt-6 sm:space-y-5">
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-5">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-semibold text-[#092B59]">
              Name <span className="text-red-600">*</span>
            </label>
            <input
              id="name"
              type="text"
              placeholder="e.g., Ananya Reddy"
              {...register('name')}
              className={cn(
                inputBaseClass,
                errors.name ? 'border-red-500' : 'border-[#DCE8F7]'
              )}
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name ? (
              <motion.p
                initial={{ opacity: 0, x: -6 }}
                animate={{ opacity: 1, x: [0, -4, 4, -2, 0] }}
                transition={{ duration: 0.28 }}
                className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.name.message}</span>
              </motion.p>
            ) : null}
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phone" className="block text-sm font-semibold text-[#092B59]">
              Phone <span className="text-red-600">*</span>
            </label>
            <input
              id="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="e.g., 9876543210"
              {...register('phone')}
              className={cn(
                inputBaseClass,
                errors.phone ? 'border-red-500' : 'border-[#DCE8F7]'
              )}
              aria-invalid={Boolean(errors.phone)}
            />
            {errors.phone ? (
              <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.phone.message}</span>
              </p>
            ) : null}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-[#092B59]">
              Email <span className="text-red-600">*</span>
            </label>
            <input
              id="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder="e.g., name@company.com"
              {...register('email')}
              className={cn(
                inputBaseClass,
                errors.email ? 'border-red-500' : 'border-[#DCE8F7]'
              )}
              aria-invalid={Boolean(errors.email)}
            />
            {errors.email ? (
              <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.email.message}</span>
              </p>
            ) : null}
          </div>

          {/* Business / College Name */}
          <div>
            <label
              htmlFor="organization"
              className="block text-sm font-semibold text-[#092B59]"
            >
              Business / College Name <span className="text-red-600">*</span>
            </label>
            <input
              id="organization"
              type="text"
              placeholder="e.g., Startup / Retail Store / JNTUH"
              {...register('organization')}
              className={cn(
                inputBaseClass,
                errors.organization ? 'border-red-500' : 'border-[#DCE8F7]'
              )}
              aria-invalid={Boolean(errors.organization)}
            />
            {errors.organization ? (
              <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.organization.message}</span>
              </p>
            ) : null}
          </div>

          {/* Service Required */}
          <div>
            <label
              htmlFor="serviceRequired"
              className="block text-sm font-semibold text-[#092B59]"
            >
              Service Required <span className="text-red-600">*</span>
            </label>
            <select
              id="serviceRequired"
              {...register('serviceRequired')}
              className={cn(
                inputBaseClass,
                errors.serviceRequired ? 'border-red-500' : 'border-[#DCE8F7]'
              )}
              aria-invalid={Boolean(errors.serviceRequired)}
            >
              {SERVICE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.serviceRequired ? (
              <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.serviceRequired.message}</span>
              </p>
            ) : null}
          </div>

          {/* Budget Range */}
          <div>
            <label
              htmlFor="budgetRange"
              className="block text-sm font-semibold text-[#092B59]"
            >
              Budget Range <span className="text-red-600">*</span>
            </label>
            <select
              id="budgetRange"
              {...register('budgetRange')}
              className={cn(
                inputBaseClass,
                errors.budgetRange ? 'border-red-500' : 'border-[#DCE8F7]'
              )}
              aria-invalid={Boolean(errors.budgetRange)}
            >
              {BUDGET_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.budgetRange ? (
              <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{errors.budgetRange.message}</span>
              </p>
            ) : null}
          </div>
        </div>

        {/* Project Description */}
        <div>
          <label
            htmlFor="projectDescription"
            className="block text-sm font-semibold text-[#092B59]"
          >
            Project Description <span className="text-red-600">*</span>
          </label>
          <textarea
            id="projectDescription"
            rows={3}
            placeholder="Briefly describe your website, e-commerce store, AI chatbot, mobile app, or academic project..."
            {...register('projectDescription')}
            className={cn(
              inputBaseClass,
              errors.projectDescription ? 'border-red-500' : 'border-[#DCE8F7]'
            )}
            aria-invalid={Boolean(errors.projectDescription)}
          />
          {errors.projectDescription ? (
            <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-red-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              <span>{errors.projectDescription.message}</span>
            </p>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Button
            type="submit"
            size="lg"
            disabled={isPreparing}
            leftIcon={
              isPreparing ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <MessageCircle className="h-4 w-4" />
              )
            }
          >
            {isPreparing ? 'Preparing WhatsApp Enquiry...' : 'Submit via WhatsApp'}
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="lg"
            onClick={handleReset}
            leftIcon={<RefreshCw className="h-4 w-4" />}
          >
            Reset Form
          </Button>
        </div>
      </form>

      {/* Honest WhatsApp Submission Panel */}
      <AnimatePresence>
        {preparedMessage ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="mt-7 rounded-2xl border border-[#2684FF] bg-[#F1F7FF] p-5 sm:p-6"
            role="region"
            aria-label="Prepared WhatsApp enquiry message"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-base font-bold text-[#092B59]">
                  Ready to Send via WhatsApp
                </h3>
                <p className="mt-1 text-xs text-[#60738D]">
                  WhatsApp is our direct submission method—select any coordinator below to open WhatsApp with your validated details pre-filled.
                </p>
              </div>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#DCE8F7] bg-white px-3 py-2 text-xs font-semibold text-[#092B59] transition-colors hover:border-[#0759D1] hover:text-[#0759D1] cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Message</span>
                  </>
                )}
              </button>
            </div>

            <pre className="mt-4 max-h-56 overflow-y-auto whitespace-pre-wrap rounded-xl border border-[#DCE8F7] bg-white p-4 font-mono text-xs leading-relaxed text-[#102A50]">
              {preparedMessage}
            </pre>

            <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#0759D1]">
              Send Enquiry on WhatsApp
            </p>
            <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {CONTACTS.map((person) => (
                <a
                  key={person.id}
                  href={buildWhatsAppLink(person.phone, preparedMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[#DCE8F7] bg-white px-4 py-3 transition-all hover:border-[#0759D1] hover:shadow-sm"
                >
                  <div>
                    <p className="text-sm font-bold text-[#092B59]">
                      WhatsApp {person.name}
                    </p>
                    <p className="text-xs text-[#60738D]">{person.phone}</p>
                  </div>
                  <ExternalLink className="h-4 w-4 text-[#0759D1]" />
                </a>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

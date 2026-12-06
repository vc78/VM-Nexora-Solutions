import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Loader2,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { CONTACTS } from '../data/site';
import { SERVICES } from '../data/services';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { findSeoRoute } from '../data/seoRoutes';
import { buildWhatsAppLink } from '../lib/whatsapp';
import { trackConversionEvent } from '../lib/analytics';
import { PageTransition, ScrollReveal } from '../components/animations/MotionPrimitives';
import { PageHeader } from '../components/sections/PageHeader';
import { Button } from '../components/common/Button';
import { cn } from '../lib/utils';

const TIME_SLOTS = [
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '02:00 PM',
  '03:00 PM',
  '04:00 PM',
  '05:00 PM',
  '06:00 PM',
];

const CONSULTATION_STEPS = [
  { step: '1. Book a Slot', desc: 'Fill in your details and choose a convenient IST date and time.' },
  { step: '2. Join the Meeting', desc: 'Connect with our Hyderabad team via phone, WhatsApp, or video call.' },
  { step: '3. Discuss & Plan', desc: 'Share your requirements and receive clear architecture suggestions.' },
  { step: '4. Get a Proposal', desc: 'Receive a tailored roadmap, timeline, and quote or academic package.' },
];

const MOBILE_STEP_LABELS = [
  { id: 1, label: 'Service' },
  { id: 2, label: 'Date' },
  { id: 3, label: 'Time' },
  { id: 4, label: 'Details' },
  { id: 5, label: 'Confirm' },
] as const;

const consultationSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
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
  serviceType: z.string().trim().min(1, 'Please select a consultation topic.'),
  summary: z
    .string()
    .trim()
    .min(10, 'Please briefly describe your project or business goal (at least 10 characters).')
    .max(500, 'Summary must be under 500 characters.'),
});

type ConsultationValues = z.infer<typeof consultationSchema>;

export function BookConsultationPage() {
  const seo = findSeoRoute('/book-consultation');
  useDocumentMeta({
    title: seo?.title ?? 'Book a Technology Consultation | VM Nexora Solutions',
    description:
      seo?.description ??
      'Schedule a free consultation slot with VM Nexora Solutions in Hyderabad to plan your website, e-commerce store, mobile app, AI solution, or final-year academic project.',
    canonicalPath: '/book-consultation',
    jsonLd: seo?.jsonLd,
  });

  const { calendarCells, monthLabel, defaultDateLabel } = useMemo(() => {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    const monthTitle = today.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
    const firstDay = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const startOffset = (firstDay.getDay() + 6) % 7;

    const cells: Array<{
      key: string;
      dayNum: number | null;
      label: string;
      disabled: boolean;
    }> = [];

    for (let i = 0; i < startOffset; i += 1) {
      cells.push({ key: `empty-${i}`, dayNum: null, label: '', disabled: true });
    }

    let firstValid = '';
    for (let day = 1; day <= daysInMonth; day += 1) {
      const dateObj = new Date(year, month, day);
      const isSunday = dateObj.getDay() === 0;
      const isPast = day < today.getDate();
      const formatted = dateObj.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
      const disabled = isSunday || isPast;
      if (!disabled && !firstValid) {
        firstValid = formatted;
      }
      cells.push({
        key: `day-${day}`,
        dayNum: day,
        label: formatted,
        disabled,
      });
    }

    if (!firstValid) {
      const next = new Date(year, month + 1, 1);
      if (next.getDay() === 0) next.setDate(2);
      firstValid = next.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
    }

    return {
      calendarCells: cells,
      monthLabel: monthTitle,
      defaultDateLabel: firstValid,
    };
  }, []);

  const [mobileStep, setMobileStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [isMobileView, setIsMobileView] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(max-width: 767px)');
    const sync = () => setIsMobileView(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);
  const [selectedDate, setSelectedDate] = useState(defaultDateLabel);
  const [selectedSlot, setSelectedSlot] = useState('03:00 PM');
  const [preparedBooking, setPreparedBooking] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors },
  } = useForm<ConsultationValues>({
    resolver: zodResolver(consultationSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      serviceType: SERVICES[0].title,
      summary: '',
    },
  });

  const selectedService = watch('serviceType');
  const summaryLength = watch('summary')?.length ?? 0;
  const fullNameVal = watch('fullName')?.trim() ?? '';
  const emailVal = watch('email')?.trim() ?? '';
  const phoneVal = watch('phone')?.trim() ?? '';
  const detailsComplete = fullNameVal.length >= 2 && emailVal.includes('@') && phoneVal.length >= 10;

  const desktopProgress = preparedBooking
    ? 100
    : detailsComplete && selectedDate && selectedSlot
      ? 72
      : detailsComplete
        ? 45
        : 20;

  const mobileProgress = (mobileStep / 5) * 100;

  const onSubmit = async (data: ConsultationValues) => {
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 250));
    const msg = [
      'Hello VM Nexora Solutions Team,',
      '',
      'I would like to book a Free Consultation:',
      `• Full Name: ${data.fullName}`,
      `• Email: ${data.email}`,
      `• Phone: ${data.phone}`,
      `• Service / Consultation Type: ${data.serviceType}`,
      `• Preferred Date: ${selectedDate}`,
      `• Preferred Time (IST): ${selectedSlot}`,
      `• Requirement Summary: ${data.summary}`,
      '',
      'Please confirm this consultation slot.',
    ].join('\n');
    setPreparedBooking(msg);
    setMobileStep(5);
    setCopied(false);
    setIsSubmitting(false);
    trackConversionEvent('consultation_slot_prepared', {
      service: data.serviceType,
      slot: `${selectedDate} ${selectedSlot}`,
    });
  };

  const handleCopy = async () => {
    if (!preparedBooking) return;
    try {
      await navigator.clipboard.writeText(preparedBooking);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleResetMobileFlow = () => {
    reset();
    setPreparedBooking(null);
    setMobileStep(1);
    setCopied(false);
  };

  const inputClass =
    'mt-1.5 w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#102A50] placeholder:text-[#60738D]/70 focus:border-[#0759D1] focus:outline-none focus:ring-2 focus:ring-[#0759D1]/15 sm:px-4';

  const renderCalendar = () => (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-bold uppercase tracking-wider text-[#60738D]">
          {monthLabel} (Mon–Sat)
        </p>
        <span className="rounded-full bg-[#F1F7FF] px-2.5 py-0.5 text-xs font-semibold text-[#0759D1]">
          {selectedDate}
        </span>
      </div>

      <div className="mt-3 rounded-2xl border border-[#DCE8F7] bg-[#F1F7FF]/35 p-2.5 sm:p-4">
        <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-bold uppercase tracking-wide text-[#60738D] sm:gap-2">
          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((wd) => (
            <div key={wd} className="py-1">
              {wd}
            </div>
          ))}
        </div>
        <div className="mt-1 grid grid-cols-7 gap-1 sm:gap-2">
          {calendarCells.map((cell) => {
            if (cell.dayNum === null) {
              return <div key={cell.key} className="min-h-[40px] sm:min-h-[44px]" />;
            }
            const active = selectedDate === cell.label;
            return (
              <motion.button
                key={cell.key}
                type="button"
                disabled={cell.disabled}
                whileTap={cell.disabled ? undefined : { scale: 0.92 }}
                onClick={() => setSelectedDate(cell.label)}
                aria-pressed={active}
                aria-label={`Select ${cell.label}`}
                className={cn(
                  'flex min-h-[40px] items-center justify-center rounded-xl border text-xs font-bold transition-all sm:min-h-[44px] sm:text-sm',
                  cell.disabled
                    ? 'cursor-not-allowed border-transparent bg-transparent text-[#60738D]/35'
                    : active
                      ? 'cursor-pointer border-[#0759D1] bg-[#0759D1] text-white shadow-sm ring-2 ring-[#2684FF]/40'
                      : 'cursor-pointer border-[#DCE8F7] bg-white text-[#092B59] hover:border-[#2684FF] hover:bg-[#F1F7FF]'
                )}
              >
                {cell.dayNum}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );

  const renderTimeSlots = () => (
    <div>
      <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#60738D]">
        <Clock className="h-3.5 w-3.5 text-[#0759D1]" />
        <span>Available Time Slots (IST)</span>
      </p>
      <div className="mt-2.5 grid grid-cols-2 gap-2 min-[420px]:grid-cols-3 sm:grid-cols-4">
        {TIME_SLOTS.map((slot) => {
          const active = selectedSlot === slot;
          return (
            <motion.button
              key={slot}
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedSlot(slot)}
              aria-pressed={active}
              className={cn(
                'relative min-h-[44px] overflow-hidden rounded-xl border px-3 py-2 text-xs font-semibold transition-all cursor-pointer',
                active
                  ? 'border-[#0759D1] text-white shadow-sm ring-2 ring-[#2684FF]/35'
                  : 'border-[#DCE8F7] bg-white text-[#102A50] hover:border-[#2684FF] hover:bg-[#F1F7FF]'
              )}
            >
              {active ? (
                <motion.span
                  layoutId="consultation-slot-pill"
                  transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                  className="absolute inset-0 bg-[#0759D1]"
                  aria-hidden="true"
                />
              ) : null}
              <span className="relative z-10">{slot}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );

  const renderConfirmationBox = () =>
    preparedBooking ? (
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        className="rounded-2xl border border-[#2684FF] bg-[#F1F7FF] p-4 sm:p-5"
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-[#092B59]">
              Slot Request Ready — Send via WhatsApp
            </h3>
            <p className="mt-0.5 text-xs text-[#60738D]">
              <strong>{selectedService}</strong> • <strong>{selectedDate}</strong> at{' '}
              <strong>{selectedSlot} IST</strong>
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-lg border border-[#DCE8F7] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#092B59] cursor-pointer"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {CONTACTS.map((c) => (
            <a
              key={c.id}
              href={buildWhatsAppLink(c.phone, preparedBooking)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] items-center justify-between rounded-xl border border-[#DCE8F7] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#092B59] hover:border-[#0759D1]"
            >
              <span>Send to {c.name} ({c.phone})</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#0759D1]" />
            </a>
          ))}
        </div>
      </motion.div>
    ) : null;

  return (
    <PageTransition>
      <PageHeader
        eyebrow="Book a Consultation"
        title="Schedule a Consultation With Our Experts"
        description="Discuss your project, receive practical architecture advice, and pick a convenient time slot with our Hyderabad team."
      />

      <section className="py-8 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="rounded-2xl border border-[#DCE8F7] bg-white p-4 shadow-card sm:rounded-3xl sm:p-8"
              >
                {isMobileView ? (
                /* MOBILE 5-STEP WIZARD (< md) */
                <div>
                  {/* Compact 5-Step Progress Indicator */}
                  <div className="mb-4 rounded-xl border border-[#DCE8F7] bg-[#F1F7FF]/60 p-3">
                    <div className="flex items-center justify-between text-xs font-bold text-[#092B59]">
                      <span>
                        Step {mobileStep} of 5 • {MOBILE_STEP_LABELS[mobileStep - 1].label}
                      </span>
                      <span className="text-[#0759D1]">{Math.round(mobileProgress)}%</span>
                    </div>
                    <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#DCE8F7]">
                      <motion.div
                        animate={{ width: `${mobileProgress}%` }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full rounded-full bg-gradient-to-r from-[#2684FF] to-[#0759D1]"
                      />
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-1 text-[10px] font-semibold">
                      {MOBILE_STEP_LABELS.map((st) => {
                        const completed = mobileStep > st.id;
                        const current = mobileStep === st.id;
                        return (
                          <button
                            key={st.id}
                            type="button"
                            disabled={st.id === 5 && !preparedBooking}
                            onClick={() => {
                              if (st.id <= 4 || preparedBooking) {
                                setMobileStep(st.id);
                              }
                            }}
                            className={cn(
                              'rounded px-1.5 py-0.5 transition-colors cursor-pointer disabled:cursor-default',
                              current
                                ? 'bg-[#0759D1] text-white'
                                : completed
                                  ? 'text-[#0759D1]'
                                  : 'text-[#60738D]'
                            )}
                          >
                            {st.id}. {st.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    {mobileStep === 1 ? (
                      <motion.div
                        key="step-1"
                        initial={{ opacity: 0, x: 8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -8 }}
                        transition={{ duration: 0.12 }}
                      >
                        <h2 className="text-base font-bold text-[#092B59]">
                          1. Choose Consultation Service
                        </h2>
                        <p className="mt-1 text-xs text-[#60738D]">
                          Select the division or topic you want to discuss.
                        </p>

                        <div className="mt-3 space-y-2">
                          {SERVICES.map((s) => {
                            const active = selectedService === s.title;
                            return (
                              <button
                                key={s.id}
                                type="button"
                                onClick={() => setValue('serviceType', s.title, { shouldValidate: true })}
                                className={cn(
                                  'flex min-h-[48px] w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs font-semibold transition-all cursor-pointer',
                                  active
                                    ? 'border-[#0759D1] bg-[#F1F7FF] text-[#0759D1] ring-1 ring-[#0759D1]/25'
                                    : 'border-[#DCE8F7] bg-white text-[#092B59]'
                                )}
                              >
                                <span>{s.title}</span>
                                <CheckCircle2
                                  className={cn(
                                    'h-4 w-4 shrink-0',
                                    active ? 'text-[#0759D1]' : 'text-[#DCE8F7]'
                                  )}
                                />
                              </button>
                            );
                          })}
                        </div>

                        <div className="mt-4">
                          <Button
                            type="button"
                            size="lg"
                            className="w-full"
                            onClick={() => setMobileStep(2)}
                            rightIcon={<ArrowRight className="h-4 w-4" />}
                          >
                            Continue to Date
                          </Button>
                        </div>
                      </motion.div>
                    ) : null}

                    {mobileStep === 2 ? (
                      <motion.div
                        key="step-2"
                        initial={{ opacity: 0, x: 8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -8 }}
                        transition={{ duration: 0.12 }}
                      >
                        <h2 className="mb-2 text-base font-bold text-[#092B59]">
                          2. Pick a Preferred Date
                        </h2>
                        {renderCalendar()}
                        <div className="mt-4 grid grid-cols-2 gap-2.5">
                          <Button
                            type="button"
                            variant="outline"
                            size="lg"
                            className="w-full"
                            onClick={() => setMobileStep(1)}
                            leftIcon={<ArrowLeft className="h-4 w-4" />}
                          >
                            Back
                          </Button>
                          <Button
                            type="button"
                            size="lg"
                            className="w-full"
                            onClick={() => setMobileStep(3)}
                            rightIcon={<ArrowRight className="h-4 w-4" />}
                          >
                            Select Time
                          </Button>
                        </div>
                      </motion.div>
                    ) : null}

                    {mobileStep === 3 ? (
                      <motion.div
                        key="step-3"
                        initial={{ opacity: 0, x: 8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -8 }}
                        transition={{ duration: 0.12 }}
                      >
                        <h2 className="mb-2 text-base font-bold text-[#092B59]">
                          3. Select a Time Slot (IST)
                        </h2>
                        <p className="mb-3 text-xs text-[#60738D]">
                          Date selected: <strong className="text-[#092B59]">{selectedDate}</strong>
                        </p>
                        {renderTimeSlots()}
                        <div className="mt-5 grid grid-cols-2 gap-2.5">
                          <Button
                            type="button"
                            variant="outline"
                            size="lg"
                            className="w-full"
                            onClick={() => setMobileStep(2)}
                            leftIcon={<ArrowLeft className="h-4 w-4" />}
                          >
                            Back
                          </Button>
                          <Button
                            type="button"
                            size="lg"
                            className="w-full"
                            onClick={() => setMobileStep(4)}
                            rightIcon={<ArrowRight className="h-4 w-4" />}
                          >
                            Your Details
                          </Button>
                        </div>
                      </motion.div>
                    ) : null}

                    {mobileStep === 4 ? (
                      <motion.div
                        key="step-4"
                        initial={{ opacity: 0, x: 8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -8 }}
                        transition={{ duration: 0.12 }}
                        className="space-y-3"
                      >
                        <div>
                          <h2 className="text-base font-bold text-[#092B59]">
                            4. Enter Contact Details
                          </h2>
                          <p className="mt-0.5 text-xs text-[#60738D]">
                            {selectedDate} • {selectedSlot} IST
                          </p>
                        </div>

                        <div>
                          <label htmlFor="mobile-fullName" className="block text-xs font-semibold text-[#092B59]">
                            Full Name <span className="text-red-600">*</span>
                          </label>
                          <input
                            id="mobile-fullName"
                            type="text"
                            autoComplete="name"
                            placeholder="Enter your full name"
                            {...register('fullName')}
                            className={cn(inputClass, errors.fullName ? 'border-red-500' : 'border-[#DCE8F7]')}
                          />
                          {errors.fullName ? (
                            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                              <AlertCircle className="h-3.5 w-3.5" />
                              <span>{errors.fullName.message}</span>
                            </p>
                          ) : null}
                        </div>

                        <div>
                          <label htmlFor="mobile-phone" className="block text-xs font-semibold text-[#092B59]">
                            Phone Number <span className="text-red-600">*</span>
                          </label>
                          <input
                            id="mobile-phone"
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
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
                          <label htmlFor="mobile-email" className="block text-xs font-semibold text-[#092B59]">
                            Email Address <span className="text-red-600">*</span>
                          </label>
                          <input
                            id="mobile-email"
                            type="email"
                            inputMode="email"
                            autoComplete="email"
                            placeholder="name@example.com"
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
                          <div className="flex items-center justify-between">
                            <label htmlFor="mobile-summary" className="block text-xs font-semibold text-[#092B59]">
                              Requirement Summary <span className="text-red-600">*</span>
                            </label>
                            <span className="text-[11px] text-[#60738D]">{summaryLength}/500</span>
                          </div>
                          <textarea
                            id="mobile-summary"
                            rows={3}
                            placeholder="Brief overview of your project or idea..."
                            {...register('summary')}
                            className={cn(inputClass, errors.summary ? 'border-red-500' : 'border-[#DCE8F7]')}
                          />
                          {errors.summary ? (
                            <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                              <AlertCircle className="h-3.5 w-3.5" />
                              <span>{errors.summary.message}</span>
                            </p>
                          ) : null}
                        </div>

                        <div className="grid grid-cols-2 gap-2.5 pt-1">
                          <Button
                            type="button"
                            variant="outline"
                            size="lg"
                            className="w-full"
                            onClick={() => setMobileStep(3)}
                            leftIcon={<ArrowLeft className="h-4 w-4" />}
                          >
                            Back
                          </Button>
                          <Button
                            type="submit"
                            size="lg"
                            className="w-full"
                            disabled={isSubmitting}
                          >
                            {isSubmitting ? 'Preparing...' : 'Confirm Slot'}
                          </Button>
                        </div>
                      </motion.div>
                    ) : null}

                    {mobileStep === 5 ? (
                      <motion.div
                        key="step-5"
                        initial={{ opacity: 0, x: 8 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -8 }}
                        transition={{ duration: 0.12 }}
                        className="space-y-4"
                      >
                        <h2 className="text-base font-bold text-[#092B59]">
                          5. Confirm via WhatsApp
                        </h2>
                        {renderConfirmationBox()}
                        <Button
                          type="button"
                          variant="outline"
                          size="md"
                          className="w-full"
                          onClick={handleResetMobileFlow}
                        >
                          Schedule Another Consultation
                        </Button>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
                ) : (
                /* DESKTOP MULTI-PANEL VIEW (md+) */
                <div>
                  <div className="mb-6 rounded-2xl border border-[#DCE8F7] bg-[#F1F7FF]/60 p-4">
                    <div className="flex items-center justify-between text-xs font-bold text-[#092B59]">
                      <span>Booking Progress</span>
                      <span className="text-[#0759D1]">{desktopProgress}%</span>
                    </div>
                    <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#DCE8F7]">
                      <motion.div
                        initial={{ width: '20%' }}
                        animate={{ width: `${desktopProgress}%` }}
                        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                        className="h-full rounded-full bg-gradient-to-r from-[#2684FF] to-[#0759D1]"
                      />
                    </div>
                    <div className="mt-2 flex justify-between text-[11px] font-medium text-[#60738D]">
                      <span className={detailsComplete ? 'font-semibold text-[#0759D1]' : ''}>
                        1. Details
                      </span>
                      <span className={selectedDate && selectedSlot ? 'font-semibold text-[#0759D1]' : ''}>
                        2. Date &amp; Slot
                      </span>
                      <span className={preparedBooking ? 'font-semibold text-[#0759D1]' : ''}>
                        3. WhatsApp Confirm
                      </span>
                    </div>
                  </div>

                  <h2 className="text-xl font-bold text-[#092B59]">
                    1. Your Consultation Details
                  </h2>

                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fullName" className="block text-sm font-semibold text-[#092B59]">
                        Full Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        placeholder="Enter your full name"
                        {...register('fullName')}
                        className={cn(inputClass, errors.fullName ? 'border-red-500' : 'border-[#DCE8F7]')}
                      />
                      {errors.fullName ? (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                          <AlertCircle className="h-3.5 w-3.5" />
                          <span>{errors.fullName.message}</span>
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-[#092B59]">
                        Email Address <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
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
                      <label htmlFor="phone" className="block text-sm font-semibold text-[#092B59]">
                        Phone Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        placeholder="Enter 10-digit mobile number"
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
                      <label htmlFor="serviceType" className="block text-sm font-semibold text-[#092B59]">
                        Service / Consultation Type <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="serviceType"
                        {...register('serviceType')}
                        className={cn(inputClass, 'border-[#DCE8F7]')}
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mt-7 border-t border-[#DCE8F7] pt-6">
                    <h2 className="mb-3 flex items-center gap-2 text-xl font-bold text-[#092B59]">
                      <Calendar className="h-5 w-5 text-[#0759D1]" />
                      <span>2. Choose Date &amp; Time (IST)</span>
                    </h2>
                    {renderCalendar()}
                    <div className="mt-5">{renderTimeSlots()}</div>
                  </div>

                  <div className="mt-6">
                    <div className="flex items-center justify-between">
                      <label htmlFor="summary" className="block text-sm font-semibold text-[#092B59]">
                        Project / Requirement Summary <span className="text-red-600">*</span>
                      </label>
                      <span className="text-xs text-[#60738D]">{summaryLength}/500</span>
                    </div>
                    <textarea
                      id="summary"
                      rows={3}
                      placeholder="Describe your project, business idea, or academic requirement..."
                      {...register('summary')}
                      className={cn(inputClass, errors.summary ? 'border-red-500' : 'border-[#DCE8F7]')}
                    />
                    {errors.summary ? (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                        <AlertCircle className="h-3.5 w-3.5" />
                        <span>{errors.summary.message}</span>
                      </p>
                    ) : null}
                  </div>

                  <div className="mt-6">
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full"
                      disabled={isSubmitting}
                      leftIcon={
                        isSubmitting ? (
                          <Loader2 className="h-4 w-4 animate-spin" />
                        ) : (
                          <Calendar className="h-4 w-4" />
                        )
                      }
                    >
                      {isSubmitting ? 'Preparing Slot Request...' : 'Confirm Slot via WhatsApp'}
                    </Button>
                  </div>

                  <AnimatePresence>
                    {preparedBooking ? <div className="mt-6">{renderConfirmationBox()}</div> : null}
                  </AnimatePresence>
                </div>
                )}
              </form>
            </div>

            {/* Right Info Panel (Compact on Mobile, Full Info on lg+) */}
            <div className="space-y-4 lg:col-span-5 lg:space-y-6">
              <div className="hidden space-y-6 lg:block">
                <ScrollReveal>
                  <div className="rounded-3xl border border-[#DCE8F7] bg-[#F1F7FF]/70 p-6 shadow-card sm:p-7">
                    <h2 className="text-xl font-bold text-[#092B59]">Why Book a Consultation?</h2>
                    <ul className="mt-4 space-y-3">
                      {[
                        'Understand the best technical architecture for your idea or business.',
                        'Receive a clear project roadmap, timeline, and custom quote or academic package.',
                        'Discuss technologies, integrations, AI capabilities, or college guidelines.',
                        'Speak directly with our Hyderabad technical leads with zero obligation.',
                      ].map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-[#102A50]">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0759D1]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </ScrollReveal>

                <ScrollReveal delay={0.08}>
                  <div className="rounded-3xl border border-[#DCE8F7] bg-white p-6 shadow-card sm:p-7">
                    <h2 className="text-lg font-bold text-[#092B59]">Our Consultation Process</h2>
                    <div className="mt-4 space-y-4">
                      {CONSULTATION_STEPS.map((st) => (
                        <div key={st.step} className="rounded-xl border border-[#DCE8F7] bg-[#F1F7FF]/45 p-3.5">
                          <p className="text-sm font-bold text-[#0759D1]">{st.step}</p>
                          <p className="mt-1 text-xs leading-relaxed text-[#60738D]">{st.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </ScrollReveal>
              </div>

              <ScrollReveal delay={0.06}>
                <div className="rounded-2xl bg-gradient-to-br from-[#092B59] to-[#0759D1] p-5 text-white shadow-lg sm:rounded-3xl sm:p-6">
                  <h3 className="text-base font-bold text-white sm:text-lg">Need Immediate Assistance?</h3>
                  <p className="mt-1 text-xs text-[#DCE8F7]">
                    Call or WhatsApp {CONTACTS[0].name} ({CONTACTS[0].phone}) or {CONTACTS[1].name} ({CONTACTS[1].phone}) directly.
                  </p>
                  <div className="mt-3.5 grid grid-cols-2 gap-2.5 sm:mt-4 sm:flex sm:flex-wrap">
                    <a
                      href={CONTACTS[0].whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-[#092B59]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#0759D1]" />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={`tel:+91${CONTACTS[0].phone}`}
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-bold text-white"
                    >
                      <Phone className="h-3.5 w-3.5" />
                      <span>Call Now</span>
                    </a>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}

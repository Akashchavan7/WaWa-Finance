'use client';

import { useEffect, useId, useState, type ReactNode, type SelectHTMLAttributes } from 'react';
import clsx from 'clsx';
import { AnimatePresence, motion } from 'framer-motion';
import { useForm, useWatch, type FieldError } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { site } from '@/content/site';
import { enquirySchema, type EnquiryInput, type EnquiryValues } from '@/lib/enquiry-schema';
import { useEnquiryIntent } from '@/components/providers/EnquiryIntent';
import { PillButton } from '@/components/ui/Pill';
import { Reveal } from '@/components/ui/Reveal';
import { EASE_LUXE } from '@/lib/motion';

const { enquiry } = site;

type Status = 'idle' | 'sending' | 'sent' | 'error';

const fieldBase =
  'block w-full border-0 border-b border-navy/25 bg-transparent px-0 py-3 text-[0.9375rem] text-navy ' +
  'placeholder:text-muted/60 transition-colors focus:border-gold-dark focus:ring-0 focus:outline-none ' +
  'aria-[invalid=true]:border-red-700';

function Field({
  label,
  error,
  children,
  id,
}: {
  label: string;
  error?: FieldError;
  children: ReactNode;
  id: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-medium text-muted">
        {label}
      </label>
      {children}
      {error?.message && (
        <p id={`${id}-error`} className="mt-2 text-xs text-red-700">
          {error.message}
        </p>
      )}
    </div>
  );
}

function Select({ id, invalid, children, ...rest }: SelectHTMLAttributes<HTMLSelectElement> & { invalid: boolean }) {
  return (
    <div className="relative">
      <select
        id={id}
        aria-invalid={invalid}
        aria-describedby={invalid ? `${id}-error` : undefined}
        className={clsx(fieldBase, 'cursor-pointer appearance-none pr-8')}
        {...rest}
      >
        {children}
      </select>
      <span aria-hidden className="pointer-events-none absolute top-1/2 right-1 -translate-y-1/2 text-xs text-navy">
        ⌄
      </span>
    </div>
  );
}

export function Enquiry() {
  const uid = useId();
  const fid = (name: string) => `${uid}-${name}`;
  const { intent } = useEnquiryIntent();
  const [status, setStatus] = useState<Status>('idle');
  // The thank-you note clears once another CTA re-targets the form.
  const [sentNonce, setSentNonce] = useState<number | null>(null);
  const currentNonce = intent?.nonce ?? 0;
  const showSent = status === 'sent' && sentNonce === currentNonce;

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    clearErrors,
    reset,
    control,
    formState: { errors },
  } = useForm<EnquiryInput, unknown, EnquiryValues>({
    resolver: zodResolver(enquirySchema),
    mode: 'onTouched',
    defaultValues: {
      role: 'seeker',
      fullName: '',
      mobile: '',
      email: '',
      fundingType: 'personal',
      investmentRange: '',
      consent: false,
      company: '',
    },
  });

  const role = useWatch({ control, name: 'role' });

  // A CTA elsewhere on the page preselects the toggle.
  useEffect(() => {
    if (!intent) return;
    setValue('role', intent.role);
    clearErrors(['fundingType', 'investmentRange']);
  }, [intent, setValue, clearErrors]);

  const onSubmit = async (values: EnquiryValues) => {
    setStatus('sending');
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      if (res.status === 422) {
        const data = (await res.json()) as { errors?: Record<string, string[] | undefined> };
        for (const [name, messages] of Object.entries(data.errors ?? {})) {
          if (messages?.[0]) setError(name as keyof EnquiryInput, { message: messages[0] });
        }
        setStatus('idle');
        return;
      }
      if (!res.ok) throw new Error(`Enquiry failed with ${res.status}`);
      setStatus('sent');
      setSentNonce(currentNonce);
      reset({ ...values, fullName: '', mobile: '', email: '', consent: false, company: '' });
    } catch {
      setStatus('error');
    }
  };

  const err = (name: keyof EnquiryInput) => ({
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `${fid(name)}-error` : undefined,
  });

  return (
    <section id={enquiry.id} aria-labelledby="enquiry-title" className="py-28 md:py-40">
      <div className="container-wide">
        <div className="mx-auto max-w-[64rem]">
          <Reveal>
            <p className="eyebrow text-gold-dark">{enquiry.eyebrow}</p>
            <h2 id="enquiry-title" className="mt-5 font-serif text-[clamp(2.75rem,5.5vw,5rem)] leading-tight">
              {enquiry.title}
            </h2>
          </Reveal>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-10" aria-describedby={`${uid}-status`}>
            <fieldset>
              <legend className="sr-only">I am</legend>
              <div className="flex flex-wrap gap-3">
                {enquiry.roles.map((r) => (
                  <label
                    key={r.value}
                    className={clsx(
                      'cursor-pointer rounded-full border px-6 py-3 text-[0.8125rem] font-medium transition-colors duration-300',
                      'has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-gold-dark',
                      role === r.value
                        ? 'border-navy bg-navy text-ivory'
                        : 'border-navy/40 text-navy hover:border-navy',
                    )}
                  >
                    <input
                      type="radio"
                      value={r.value}
                      className="sr-only"
                      {...register('role', {
                        onChange: () => clearErrors(['fundingType', 'investmentRange']),
                      })}
                    />
                    {r.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="mt-12 grid gap-x-12 gap-y-9 md:grid-cols-2">
              <Field id={fid('fullName')} label="Full name" error={errors.fullName}>
                <input
                  id={fid('fullName')}
                  type="text"
                  autoComplete="name"
                  className={fieldBase}
                  {...err('fullName')}
                  {...register('fullName')}
                />
              </Field>

              <Field id={fid('mobile')} label="Mobile number" error={errors.mobile}>
                <input
                  id={fid('mobile')}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  className={fieldBase}
                  {...err('mobile')}
                  {...register('mobile')}
                />
              </Field>

              <Field id={fid('email')} label="Email" error={errors.email}>
                <input
                  id={fid('email')}
                  type="email"
                  autoComplete="email"
                  className={fieldBase}
                  {...err('email')}
                  {...register('email')}
                />
              </Field>

              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={role}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: EASE_LUXE }}
                >
                  {role === 'seeker' ? (
                    <Field id={fid('fundingType')} label="Funding type" error={errors.fundingType}>
                      <Select id={fid('fundingType')} invalid={Boolean(errors.fundingType)} {...register('fundingType')}>
                        {enquiry.fundingTypes.map((o) => (
                          <option key={o.value} value={o.value}>
                            {o.label}
                          </option>
                        ))}
                      </Select>
                    </Field>
                  ) : (
                    <Field id={fid('investmentRange')} label="Amount of interest" error={errors.investmentRange}>
                      <Select
                        id={fid('investmentRange')}
                        invalid={Boolean(errors.investmentRange)}
                        {...register('investmentRange')}
                      >
                        <option value="">Select an amount</option>
                        {enquiry.investmentRanges.map((o) => (
                          <option key={o.value} value={o.value}>
                            {o.label}
                          </option>
                        ))}
                      </Select>
                    </Field>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Honeypot for bots: hidden from people and assistive tech. */}
            <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label>
                Company
                <input type="text" tabIndex={-1} autoComplete="off" {...register('company')} />
              </label>
            </div>

            <div className="mt-12">
              <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-muted">
                <input
                  type="checkbox"
                  className="mt-0.5 size-4 shrink-0 cursor-pointer rounded-sm accent-navy"
                  {...err('consent')}
                  {...register('consent')}
                />
                <span>{enquiry.consent}</span>
              </label>
              {errors.consent?.message && (
                <p id={`${fid('consent')}-error`} className="mt-2 text-xs text-red-700">
                  {errors.consent.message}
                </p>
              )}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <PillButton type="submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending' : enquiry.submit}
              </PillButton>
            </div>

            <div id={`${uid}-status`} aria-live="polite" className="mt-8 min-h-6">
              {showSent && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="max-w-xl border-l-2 border-gold pl-5"
                >
                  <p className="font-serif text-2xl text-navy">{enquiry.success.title}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{enquiry.success.text}</p>
                </motion.div>
              )}
              {status === 'error' && <p className="text-sm text-red-700">{enquiry.error}</p>}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}


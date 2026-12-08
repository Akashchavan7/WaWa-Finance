import { z } from 'zod';

/** Shared by the client form and the API route, so both validate identically. */

export const ROLES = ['seeker', 'investor'] as const;
export const FUNDING_TYPES = ['personal', 'business'] as const;
export const INVESTMENT_RANGES = ['under-10l', '10l-50l', '50l-1cr', 'above-1cr'] as const;

// Indian mobile: optional +91 / 91 / 0 prefix, then 10 digits starting 6 to 9.
const MOBILE_RE = /^(?:\+?91[\s-]?|0)?[6-9]\d{4}[\s-]?\d{5}$/;

export const enquirySchema = z
  .object({
    role: z.enum(ROLES),
    fullName: z
      .string()
      .trim()
      .min(2, { error: 'Please enter your full name.' })
      .max(80, { error: 'Please keep your name under 80 characters.' }),
    mobile: z
      .string()
      .trim()
      .regex(MOBILE_RE, { error: 'Enter a valid 10-digit Indian mobile number.' }),
    email: z
      .string()
      .trim()
      .max(120, { error: 'Please use a shorter email address.' })
      .pipe(z.email({ error: 'Enter a valid email address.' })),
    fundingType: z.enum(FUNDING_TYPES).optional(),
    investmentRange: z
      .union([z.enum(INVESTMENT_RANGES), z.literal('')])
      .optional(),
    consent: z.boolean().refine((v) => v === true, {
      error: 'Please confirm you agree to be contacted.',
    }),
    // Honeypot: real visitors never see or fill this field.
    company: z.string().max(0).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.role === 'seeker' && !data.fundingType) {
      ctx.addIssue({ code: 'custom', path: ['fundingType'], message: 'Choose a funding type.' });
    }
    if (data.role === 'investor' && !data.investmentRange) {
      ctx.addIssue({
        code: 'custom',
        path: ['investmentRange'],
        message: 'Choose the amount you are interested in.',
      });
    }
  });

export type EnquiryInput = z.input<typeof enquirySchema>;
export type EnquiryValues = z.output<typeof enquirySchema>;

/** Normalised record the server stores: only the field that matches the role is kept. */
export function toEnquiryRecord(values: EnquiryValues) {
  const digits = values.mobile.replace(/\D/g, '').slice(-10);
  return {
    role: values.role,
    fullName: values.fullName,
    mobile: `+91${digits}`,
    email: values.email.toLowerCase(),
    ...(values.role === 'seeker'
      ? { fundingType: values.fundingType }
      : { investmentRange: values.investmentRange || undefined }),
    consentAt: new Date().toISOString(),
  };
}

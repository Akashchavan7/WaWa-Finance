'use client';

import clsx from 'clsx';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import type { EnquiryRole } from '@/content/site';
import { useEnquiryIntent } from '@/components/providers/EnquiryIntent';

type Variant = 'solid' | 'outline';

export function pillClasses(variant: Variant = 'solid', className?: string) {
  return clsx(
    'group inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-7 py-3.5',
    'text-[0.6875rem] font-semibold uppercase tracking-[0.22em] transition-colors duration-300',
    'disabled:cursor-not-allowed disabled:opacity-60',
    variant === 'solid' && 'bg-navy text-ivory hover:bg-gold-dark',
    variant === 'outline' && 'border border-gold-dark/50 text-navy hover:border-navy hover:bg-navy hover:text-ivory',
    className,
  );
}

function Arrow() {
  return (
    <span aria-hidden className="transition-transform duration-300 ease-out group-hover:translate-x-1">
      →
    </span>
  );
}

export function PillButton({
  variant,
  className,
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; children: ReactNode }) {
  return (
    <button className={pillClasses(variant, className)} {...rest}>
      {children}
      <Arrow />
    </button>
  );
}

/** Jumps to the enquiry form and preselects its toggle. A plain anchor: native scroll, native history. */
export function IntentLink({
  intent,
  variant,
  className,
  children,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { intent: EnquiryRole; variant?: Variant; children: ReactNode }) {
  const { selectRole } = useEnquiryIntent();
  return (
    <a
      href="#enquire"
      onClick={() => selectRole(intent)}
      className={pillClasses(variant, className)}
      {...rest}
    >
      {children}
      <Arrow />
    </a>
  );
}

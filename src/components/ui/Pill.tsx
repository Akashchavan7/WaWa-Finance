'use client';

import clsx from 'clsx';
import { ArrowRight } from 'lucide-react';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import type { EnquiryRole } from '@/content/site';
import { useEnquiryIntent } from '@/components/providers/EnquiryIntent';

export type PillVariant = 'solid' | 'gold' | 'outline' | 'outline-light';

export function pillClasses(variant: PillVariant = 'solid', size: 'md' | 'sm' = 'md', className?: string) {
  return clsx(
    'group relative inline-flex items-center justify-center gap-3 overflow-hidden rounded-full',
    'font-semibold uppercase transition-[background-color,color,border-color,box-shadow] duration-300',
    'disabled:cursor-not-allowed disabled:opacity-60',
    size === 'md' ? 'min-h-12 px-7 py-3.5 text-[0.6875rem] tracking-[0.2em]' : 'min-h-10 px-5 py-2.5 text-[0.625rem] tracking-[0.18em]',
    variant === 'solid' && 'bg-navy text-ivory hover:bg-navy-soft hover:shadow-[0_10px_30px_-12px_rgba(11,17,30,0.6)]',
    variant === 'gold' &&
      'bg-gradient-to-r from-[#e3c58c] via-gold to-[#c19a55] text-navy hover:shadow-[0_10px_30px_-10px_rgba(205,169,104,0.75)]',
    variant === 'outline' && 'border border-navy/25 text-navy hover:border-navy hover:bg-navy hover:text-ivory',
    variant === 'outline-light' && 'border border-ivory/30 text-ivory hover:border-ivory hover:bg-ivory hover:text-navy',
    className,
  );
}

function Inner({ children }: { children: ReactNode }) {
  return (
    <>
      {/* Sheen that sweeps across on hover. */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/25 opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100 motion-reduce:hidden"
      />
      <span className="relative">{children}</span>
      <ArrowRight
        aria-hidden
        strokeWidth={1.8}
        className="relative size-3.5 transition-transform duration-300 group-hover:translate-x-1"
      />
    </>
  );
}

export function PillButton({
  variant,
  size,
  className,
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: PillVariant; size?: 'md' | 'sm'; children: ReactNode }) {
  return (
    <button className={pillClasses(variant, size, className)} {...rest}>
      <Inner>{children}</Inner>
    </button>
  );
}

/** Jumps to the enquiry form and preselects its toggle. A plain anchor: native scroll, native history. */
export function IntentLink({
  intent,
  variant,
  size,
  className,
  children,
  onClick,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & {
  intent: EnquiryRole;
  variant?: PillVariant;
  size?: 'md' | 'sm';
  children: ReactNode;
}) {
  const { selectRole } = useEnquiryIntent();
  return (
    <a
      href="#enquire"
      onClick={(e) => {
        selectRole(intent);
        onClick?.(e);
      }}
      className={pillClasses(variant, size, className)}
      {...rest}
    >
      <Inner>{children}</Inner>
    </a>
  );
}

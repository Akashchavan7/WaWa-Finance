'use client';

import { useRef, type HTMLAttributes, type PointerEvent } from 'react';
import clsx from 'clsx';

/** Card with a soft gold light that follows the pointer. */
export function SpotlightCard({
  className,
  children,
  glow = 'rgba(205,169,104,0.18)',
  ...rest
}: HTMLAttributes<HTMLDivElement> & { glow?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--sx', `${e.clientX - r.left}px`);
    el.style.setProperty('--sy', `${e.clientY - r.top}px`);
  };
  return (
    <div ref={ref} onPointerMove={onMove} className={clsx('group/spot relative isolate overflow-hidden', className)} {...rest}>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-0 opacity-0 transition-opacity duration-500 group-hover/spot:opacity-100"
        style={{ background: `radial-gradient(520px circle at var(--sx, 50%) var(--sy, 50%), ${glow}, transparent 60%)` }}
      />
      {children}
    </div>
  );
}

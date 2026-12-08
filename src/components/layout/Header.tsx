'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import clsx from 'clsx';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { site } from '@/content/site';
import { EASE_LUXE } from '@/lib/motion';
import { Logo } from '@/components/ui/Logo';
import { IntentLink } from '@/components/ui/Pill';

const sectionIds = site.nav.map((n) => n.href.slice(1));

/** Highlights the nav item for the section currently in view. */
function useActiveSection() {
  const [active, setActive] = useState<string>('top');
  useEffect(() => {
    const els = sectionIds.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => !!el);
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: [0, 0.25, 0.5] },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return active;
}

export function Header() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 24));

  // Mobile menu: lock page scroll, close on Escape, move focus in and back out.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    firstLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    const toggle = toggleRef.current;
    return () => {
      root.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      toggle?.focus();
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE_LUXE, delay: 0.2 }}
        className={clsx(
          'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-500',
          scrolled
            ? 'border-b border-line/60 bg-ivory/80 shadow-[0_8px_30px_-20px_rgba(11,17,30,0.35)] backdrop-blur-xl'
            : 'border-b border-transparent',
        )}
      >
        <div className="container-wide flex h-18 items-center justify-between gap-6 md:h-20">
          <Link href="/#top" aria-label={`${site.name} home`} className="shrink-0">
            <Logo />
          </Link>

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-8 text-[0.8125rem] font-medium">
              {site.nav.map((item) => {
                const isActive = active === item.href.slice(1);
                return (
                  <li key={item.href}>
                    <Link
                      href={`/${item.href}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={clsx(
                        'relative py-2 transition-colors hover:text-gold-dark',
                        'after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-500',
                        isActive ? 'text-gold-dark after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100',
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2.5">
            <div className="hidden items-center gap-2.5 sm:flex">
              {site.headerCtas.map((c) => (
                <IntentLink key={c.label} intent={c.role} variant={c.variant} size="sm">
                  {c.label}
                </IntentLink>
              ))}
            </div>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="grid size-11 place-items-center rounded-full border border-navy/15 bg-white/60 backdrop-blur transition-colors hover:bg-navy hover:text-ivory xl:hidden"
            >
              <Menu aria-hidden strokeWidth={1.6} className="size-5" />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ clipPath: 'circle(0% at calc(100% - 3rem) 2.5rem)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 3rem) 2.5rem)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 3rem) 2.5rem)' }}
            transition={{ duration: 0.7, ease: EASE_LUXE }}
            className="on-dark fixed inset-0 z-[80] flex flex-col overflow-y-auto bg-navy text-ivory xl:hidden"
          >
            <div aria-hidden className="pointer-events-none absolute -top-40 -right-40 size-[32rem] rounded-full bg-gold/15 blur-3xl" />
            <div className="container-wide flex h-18 items-center justify-between md:h-20">
              <Logo tone="light" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid size-11 place-items-center rounded-full border border-ivory/20 transition-colors hover:bg-ivory hover:text-navy"
              >
                <X aria-hidden strokeWidth={1.6} className="size-5" />
              </button>
            </div>
            <nav aria-label="Mobile" className="container-wide flex flex-1 flex-col justify-center py-10">
              <ul className="space-y-1">
                {site.nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: EASE_LUXE, delay: 0.15 + i * 0.05 }}
                  >
                    <Link
                      ref={i === 0 ? firstLinkRef : undefined}
                      href={`/${item.href}`}
                      onClick={() => setOpen(false)}
                      className="flex items-baseline gap-4 py-2 font-serif text-[clamp(2.25rem,8vw,3.5rem)] leading-tight transition-colors hover:text-gold"
                    >
                      <span className="font-sans text-xs text-gold">{String(i + 1).padStart(2, '0')}</span>
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-10 flex flex-wrap gap-3"
              >
                {site.headerCtas.map((c) => (
                  <IntentLink
                    key={c.label}
                    intent={c.role}
                    variant={c.variant === 'outline' ? 'outline-light' : c.variant}
                    onClick={() => setOpen(false)}
                  >
                    {c.label}
                  </IntentLink>
                ))}
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

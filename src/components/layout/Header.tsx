'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import clsx from 'clsx';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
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

/** Two-line burger that folds into a cross. */
function Burger({ open }: { open: boolean }) {
  return (
    <span aria-hidden className="relative block h-3 w-5">
      <span
        className={clsx(
          'absolute left-0 h-[1.5px] w-5 rounded-full bg-current transition-transform duration-300 ease-[var(--ease-luxe)]',
          open ? 'top-[5px] rotate-45' : 'top-0',
        )}
      />
      <span
        className={clsx(
          'absolute left-0 h-[1.5px] rounded-full bg-current transition-[transform,width] duration-300 ease-[var(--ease-luxe)]',
          open ? 'top-[5px] w-5 -rotate-45' : 'top-[10px] w-3',
        )}
      />
    </span>
  );
}

export function Header() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 24));

  // Drawer: lock page scroll, close on Escape, keep focus inside, return it to the toggle.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    const panel = panelRef.current;
    panel?.querySelector<HTMLElement>('a, button')?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
      if (e.key !== 'Tab' || !panel) return;
      const items = panel.querySelectorAll<HTMLElement>('a, button');
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    const toggle = toggleRef.current;
    return () => {
      root.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      toggle?.focus();
    };
  }, [open]);

  // Close the drawer if the window grows past the breakpoint.
  useEffect(() => {
    const mql = window.matchMedia('(min-width: 64rem)');
    const onChange = () => mql.matches && setOpen(false);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, []);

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

          <nav aria-label="Primary" className="hidden lg:block">
            <ul
              className={clsx(
                'flex items-center gap-1 rounded-full border p-1.5 text-[0.8125rem] font-medium transition-colors duration-500',
                scrolled ? 'border-navy/10 bg-white/50' : 'border-navy/10 bg-white/40 backdrop-blur-md',
              )}
            >
              {site.nav.map((item) => {
                const isActive = active === item.href.slice(1);
                return (
                  <li key={item.href} className="relative">
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        aria-hidden
                        transition={{ type: 'spring', stiffness: 380, damping: 34 }}
                        className="absolute inset-0 rounded-full bg-navy shadow-[0_6px_18px_-8px_rgba(11,17,30,0.7)]"
                      />
                    )}
                    <Link
                      href={`/${item.href}`}
                      aria-current={isActive ? 'true' : undefined}
                      className={clsx(
                        'relative block rounded-full px-4 py-2 transition-colors duration-300',
                        isActive ? 'text-ivory' : 'text-navy/75 hover:text-navy',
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
              className="grid size-11 place-items-center rounded-full border border-navy/15 bg-white/70 text-navy backdrop-blur transition-colors hover:bg-navy hover:text-ivory lg:hidden"
            >
              <Burger open={open} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <div key="drawer" className="fixed inset-0 z-[80] lg:hidden">
            {/* Backdrop: a plain tint, no blur, so it stays cheap on phones. */}
            <motion.button
              type="button"
              tabIndex={-1}
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 cursor-default bg-navy/45"
            />

            <motion.div
              ref={panelRef}
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.45, ease: EASE_LUXE }}
              className="absolute inset-y-0 right-0 flex w-[min(88vw,24rem)] flex-col bg-ivory shadow-[-30px_0_60px_-30px_rgba(11,17,30,0.45)] will-change-transform"
            >
              {/* Hairline gold edge */}
              <span aria-hidden className="absolute inset-y-0 left-0 w-px bg-gradient-to-b from-gold/0 via-gold/70 to-gold/0" />

              <div className="flex h-18 items-center justify-between px-6 md:h-20">
                <Logo />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="grid size-10 place-items-center rounded-full border border-navy/15 text-navy transition-colors hover:bg-navy hover:text-ivory"
                >
                  <X aria-hidden strokeWidth={1.6} className="size-4" />
                </button>
              </div>

              <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 pt-4">
                <p className="eyebrow mb-3 text-muted">Menu</p>
                <ul className="border-t border-line">
                  {site.nav.map((item, i) => {
                    const isActive = active === item.href.slice(1);
                    return (
                      <motion.li
                        key={item.href}
                        initial={{ opacity: 0, x: 16 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.4, ease: EASE_LUXE, delay: 0.12 + i * 0.04 }}
                        className="border-b border-line"
                      >
                        <Link
                          href={`/${item.href}`}
                          onClick={() => setOpen(false)}
                          aria-current={isActive ? 'true' : undefined}
                          className="group flex items-center gap-4 py-4"
                        >
                          <span className={clsx('w-5 text-[0.6875rem] tabular-nums', isActive ? 'text-gold-dark' : 'text-muted/70')}>
                            {String(i + 1).padStart(2, '0')}
                          </span>
                          <span
                            className={clsx(
                              'flex-1 font-serif text-[1.65rem] leading-none transition-colors',
                              isActive ? 'text-gold-dark' : 'text-navy group-hover:text-gold-dark',
                            )}
                          >
                            {item.label}
                          </span>
                          <ArrowUpRight
                            aria-hidden
                            strokeWidth={1.5}
                            className="size-4 text-navy/40 transition-[transform,color] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold-dark"
                          />
                        </Link>
                      </motion.li>
                    );
                  })}
                </ul>
              </nav>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: EASE_LUXE, delay: 0.3 }}
                className="space-y-2.5 border-t border-line bg-sand/40 px-6 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))]"
              >
                {[...site.headerCtas].reverse().map((c) => (
                  <IntentLink
                    key={c.label}
                    intent={c.role}
                    variant={c.variant === 'outline' ? 'outline' : 'gold'}
                    onClick={() => setOpen(false)}
                    className="w-full"
                  >
                    {c.label}
                  </IntentLink>
                ))}
                <p className="pt-1 text-center text-[0.6875rem] text-muted">{site.menuNote}</p>
              </motion.div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}

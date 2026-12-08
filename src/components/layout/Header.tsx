'use client';

import { useState } from 'react';
import Link from 'next/link';
import clsx from 'clsx';
import { motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { site } from '@/content/site';
import { EASE_LUXE } from '@/lib/motion';
import { Wordmark } from './Wordmark';

export function Header() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 24));

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: EASE_LUXE }}
      className={clsx(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500',
        scrolled
          ? 'border-b border-line/70 bg-ivory/85 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent',
      )}
    >
      <div className="container-wide flex h-18 items-center justify-between gap-4 md:h-20">
        <Link href="/#top" aria-label={`${site.name} home`} className="shrink-0">
          <Wordmark />
        </Link>
        <nav aria-label="Primary">
          <ul className="flex items-center gap-3.5 text-[0.75rem] font-medium sm:gap-9 sm:text-[0.8125rem]">
            {site.nav.map((item) => {
              const isCta = item.href === '#enquire';
              return (
                <li key={item.href}>
                  <Link
                    href={`/${item.href}`}
                    className={clsx(
                      'relative py-2 transition-colors hover:text-gold-dark',
                      'after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-500',
                      isCta ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100',
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </motion.header>
  );
}

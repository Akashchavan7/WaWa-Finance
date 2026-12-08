'use client';

import Link from 'next/link';
import { site } from '@/content/site';
import { Logo } from '@/components/ui/Logo';
import { Newsletter } from './Newsletter';

export function Footer() {
  const { footer } = site;
  // On large, tall screens the footer sits behind the page and is revealed as the page lifts away.
  // Keyboard focus inside it scrolls to the very end, so a focused field is never hidden behind the page.
  const revealOnFocus = () => {
    const end = document.documentElement.scrollHeight - window.innerHeight;
    if (window.scrollY < end - 2) window.scrollTo({ top: end });
  };
  return (
    <footer
      onFocusCapture={revealOnFocus}
      className="on-dark relative isolate z-0 overflow-hidden bg-navy text-ivory tall:sticky tall:bottom-0">
      <div aria-hidden className="absolute -top-48 left-1/3 -z-10 size-[36rem] rounded-full bg-gold/10 blur-3xl" />
      {/* Gold flourish along the top edge */}
      <svg aria-hidden viewBox="0 0 1440 80" preserveAspectRatio="none" className="absolute inset-x-0 top-0 -z-10 h-20 w-full">
        <path d="M0 60 C 360 0, 720 100, 1080 30 S 1440 40, 1440 40" fill="none" stroke="rgba(205,169,104,0.35)" strokeWidth="1" />
      </svg>

      <div className="container-wide pt-20 pb-10 md:pt-24">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr_1.3fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-5 font-serif text-xl text-ivory/80 italic">{site.tagline}</p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footer.columns.map((col) => (
              <div key={col.title}>
                <p className="eyebrow text-[0.625rem] text-gold">{col.title}</p>
                <ul className="mt-5 space-y-3 text-sm">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-ivory/70 transition-colors hover:text-gold">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <Newsletter />
        </div>

        <p className="mt-16 max-w-4xl border-t border-ivory/15 pt-8 text-sm leading-relaxed text-ivory/70">
          {footer.disclaimer}
        </p>
        <p className="mt-4 text-xs leading-relaxed text-ivory/50">{footer.legal.join(' · ')}</p>

        <div className="mt-10 flex flex-col gap-3 border-t border-ivory/10 pt-6 text-xs text-ivory/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>{footer.madeIn}</p>
        </div>
      </div>
      <p
        aria-hidden
        className="pointer-events-none -mt-4 bg-gradient-to-b from-gold/45 via-gold/15 to-transparent bg-clip-text text-center font-serif text-[min(17vw,14rem)] leading-[0.78] whitespace-nowrap text-transparent select-none"
      >
        WaWa Finance
      </p>
    </footer>
  );
}

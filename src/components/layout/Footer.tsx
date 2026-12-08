import Link from 'next/link';
import { site } from '@/content/site';
import { Wordmark } from './Wordmark';

export function Footer() {
  const { footer } = site;
  return (
    <footer className="on-dark bg-navy py-16 text-ivory md:py-20">
      <div className="container-wide">
        <Wordmark tone="light" />
        <p className="mt-8 max-w-3xl text-[0.9375rem] leading-relaxed text-ivory/80">{footer.disclaimer}</p>
        <div className="mt-10 flex flex-col gap-4 border-t border-ivory/15 pt-8 text-sm text-ivory/70 lg:flex-row lg:items-center lg:justify-between">
          <p>{footer.legal.join(' · ')}</p>
          <p className="flex flex-wrap items-center gap-x-2">
            {footer.links.map((l) => (
              <span key={l.href} className="flex items-center gap-x-2">
                <Link href={l.href} className="underline-offset-4 hover:text-gold hover:underline">
                  {l.label}
                </Link>
                <span aria-hidden>·</span>
              </span>
            ))}
            <span>© {new Date().getFullYear()} {site.name}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

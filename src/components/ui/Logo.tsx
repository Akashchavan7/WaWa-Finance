import clsx from 'clsx';

/** Interlaced "W" monogram with a two-line serif wordmark. */
export function Logo({ tone = 'dark', className }: { tone?: 'dark' | 'light'; className?: string }) {
  const gid = `wawa-gold-${tone}`;
  return (
    <span className={clsx('flex items-center gap-3', className)}>
      <svg viewBox="0 0 48 34" className="h-8 w-auto shrink-0 md:h-9" aria-hidden>
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#E3C58C" />
            <stop offset="0.55" stopColor="#CDA968" />
            <stop offset="1" stopColor="#8E6A2C" />
          </linearGradient>
        </defs>
        <path
          d="M2 3 L13 31 L24 9 L35 31 L46 3"
          fill="none"
          stroke={`url(#${gid})`}
          strokeWidth="3.4"
          strokeLinejoin="miter"
          strokeLinecap="square"
        />
        <path
          d="M9 3 L17 23 M31 23 L39 3"
          fill="none"
          stroke={`url(#${gid})`}
          strokeWidth="1.3"
          strokeLinecap="square"
        />
      </svg>
      <span
        className={clsx(
          'font-serif text-[1.15rem] leading-[0.95] md:text-[1.3rem]',
          tone === 'dark' ? 'text-navy' : 'text-ivory',
        )}
      >
        WaWa
        <br />
        Finance
      </span>
    </span>
  );
}

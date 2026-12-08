import clsx from 'clsx';

export function Wordmark({ tone = 'dark', className }: { tone?: 'dark' | 'light'; className?: string }) {
  return (
    <span
      className={clsx(
        'font-serif text-[1.05rem] leading-none tracking-[0.2em] whitespace-nowrap sm:text-[1.35rem] sm:tracking-[0.28em] md:text-2xl',
        tone === 'dark' ? 'text-navy' : 'text-ivory',
        className,
      )}
    >
      WAWA <span className={tone === 'dark' ? 'text-gold-dark' : 'text-gold'}>FINANCE</span>
    </span>
  );
}

'use client';

import { useRef } from 'react';
import clsx from 'clsx';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { site } from '@/content/site';
import { Reveal } from '@/components/ui/Reveal';

type Tone = (typeof site.routes.items)[number]['tone'];

const toneStyles: Record<Tone, { card: string; number: string; text: string }> = {
  navy: { card: 'bg-navy text-ivory on-dark', number: 'text-gold', text: 'text-ivory/70' },
  sand: { card: 'bg-sand text-navy', number: 'text-gold-dark', text: 'text-muted' },
  white: { card: 'bg-white text-navy', number: 'text-gold-dark', text: 'text-muted' },
};

function RouteCard({
  index,
  total,
  progress,
  item,
}: {
  index: number;
  total: number;
  progress: MotionValue<number>;
  item: (typeof site.routes.items)[number];
}) {
  const reduce = useReducedMotion();
  // Cards already covered by the next one sink back slightly.
  const targetScale = 1 - (total - 1 - index) * 0.035;
  const scale = useTransform(progress, [index / total, 1], [1, reduce ? 1 : targetScale]);
  const styles = toneStyles[item.tone];

  return (
    <li
      className="sticky"
      style={{ top: `calc(6.5rem + ${index * 1.5}rem)` }}
    >
      <motion.article
        style={{ scale }}
        className={clsx(
          'grid min-h-[19rem] origin-top items-center gap-6 rounded-[1.25rem] px-8 py-12 shadow-[0_-18px_50px_-30px_rgba(11,17,30,0.35)] md:min-h-[22rem] md:grid-cols-[1fr_2fr] md:px-16',
          styles.card,
        )}
      >
        <span
          aria-hidden
          className={clsx('font-serif text-[clamp(4.5rem,8vw,7.5rem)] leading-none italic', styles.number)}
        >
          {index + 1}
        </span>
        <div className="max-w-xl">
          <h3 className="font-serif text-[clamp(2rem,3.4vw,3rem)] leading-tight">
            <span className="sr-only">Route {index + 1}: </span>
            {item.title}
          </h3>
          <p className={clsx('mt-4 text-[0.9375rem] leading-relaxed md:text-base', styles.text)}>{item.text}</p>
        </div>
      </motion.article>
    </li>
  );
}

/** Three routes as cards that stick and stack while the page scrolls normally. */
export function Routes() {
  const listRef = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start start', 'end end'] });
  const { routes } = site;

  return (
    <section aria-labelledby="routes-title" className="pb-28 md:pb-40">
      <div className="container-wide">
        <Reveal className="text-center">
          <p className="eyebrow text-gold-dark">{routes.eyebrow}</p>
          <h2 id="routes-title" className="mt-5 font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-tight">
            {routes.title}
          </h2>
        </Reveal>

        <ol ref={listRef} className="mt-14 flex flex-col gap-8 md:mt-20 md:gap-12">
          {routes.items.map((item, i) => (
            <RouteCard key={item.title} index={i} total={routes.items.length} progress={scrollYProgress} item={item} />
          ))}
        </ol>
      </div>
    </section>
  );
}

'use client';

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from 'react';
import Image from 'next/image';
import clsx from 'clsx';
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  type AnimationPlaybackControls,
  type MotionValue,
} from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { site } from '@/content/site';
import { EASE_LUXE } from '@/lib/motion';
import { useEnquiryIntent } from '@/components/providers/EnquiryIntent';
import { Reveal } from '@/components/ui/Reveal';

const { opportunities } = site;
const items = opportunities.items;
const COUNT = items.length;

/** Degrees between neighbouring cards on the wheel. */
const STEP_DEG = 11;
/** Wheel pivot sits this many card-widths below the top of each card. */
const RADIUS = 6.5;
/** Arc distance between card centres, in card-widths (drag and wheel use it to map px to steps). */
const STEP_W = (RADIUS - 0.625) * ((STEP_DEG * Math.PI) / 180);

const mod = (v: number, n: number) => ((v % n) + n) % n;
/** Shortest signed distance from the wheel position to card i, wrapping around. */
const offsetOf = (i: number, p: number) => {
  const d = mod(i - p, COUNT);
  return d > COUNT / 2 ? d - COUNT : d;
};

function ArcCard({
  index,
  pos,
  active,
  onCardClick,
}: {
  index: number;
  pos: MotionValue<number>;
  active: boolean;
  onCardClick: (e: MouseEvent<HTMLAnchorElement>, i: number) => void;
}) {
  const o = items[index]!;
  const offset = useTransform(pos, (p) => offsetOf(index, p));
  const rotate = useTransform(offset, (d) => d * STEP_DEG);
  const rotateY = useTransform(offset, (d) => Math.max(-32, Math.min(32, d * 9)));
  const scale = useTransform(offset, (d) => 1 - Math.min(Math.abs(d), 2.5) * 0.045);
  const opacity = useTransform(offset, (d) => {
    const a = Math.abs(d);
    return a < 2.4 ? 1 : Math.max(0, 1 - (a - 2.4) / 0.8);
  });
  const zIndex = useTransform(offset, (d) => 100 - Math.round(Math.abs(d) * 10));
  const shade = useTransform(offset, (d) => Math.min(0.45, Math.abs(d) * 0.18));

  return (
    <motion.div
      data-index={index}
      style={{
        rotate,
        opacity,
        zIndex,
        transformOrigin: `50% calc(var(--card-w) * ${RADIUS})`,
      }}
      className="absolute top-6 left-1/2 ml-[calc(var(--card-w)/-2)] w-[var(--card-w)] will-change-transform"
    >
      <motion.a
        href={`#${site.enquiry.id}`}
        tabIndex={-1}
        draggable={false}
        onClick={(e) => onCardClick(e, index)}
        aria-label={`${opportunities.cta} in ${o.title}`}
        style={{ rotateY, scale, transformPerspective: 1400 }}
        className={clsx(
          'group relative block aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-navy ring-1 ring-navy/5 transition-shadow duration-700',
          active
            ? 'shadow-[0_50px_90px_-40px_rgba(11,17,30,0.65),0_0_0_1px_rgba(205,169,104,0.35)]'
            : 'shadow-[0_30px_60px_-36px_rgba(11,17,30,0.55)]',
        )}
      >
        <Image
          src={o.image.src}
          alt={o.image.alt}
          fill
          draggable={false}
          sizes="(min-width: 768px) 22rem, 70vw"
          className="pointer-events-none object-cover transition-transform duration-[1400ms] ease-[var(--ease-luxe)] group-hover:scale-[1.06]"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/10 to-navy/0" />
        {/* Cards away from the centre dim slightly, adding depth. */}
        <motion.div aria-hidden style={{ opacity: shade }} className="absolute inset-0 bg-navy" />

        <span className="absolute top-4 left-4 rounded-full border border-ivory/25 bg-navy/35 px-3 py-1 text-[0.625rem] font-semibold tracking-[0.18em] text-ivory uppercase backdrop-blur-md">
          {o.tag}
        </span>

        <span
          aria-hidden
          className={clsx(
            'absolute right-4 bottom-4 grid size-11 place-items-center rounded-full transition-all duration-500',
            active ? 'scale-100 bg-gold text-navy opacity-100' : 'scale-75 bg-ivory/10 text-ivory opacity-0',
          )}
        >
          <ArrowUpRight strokeWidth={1.6} className="size-4" />
        </span>
      </motion.a>

      <p
        aria-hidden
        className={clsx(
          'mt-5 text-center font-serif text-[clamp(1.5rem,2.2vw,2rem)] leading-none italic transition-colors duration-500',
          active ? 'text-navy' : 'text-navy/55',
        )}
      >
        {o.title.toLowerCase()}
      </p>
    </motion.div>
  );
}

export function Opportunities() {
  const { selectRole } = useEnquiryIntent();
  const reduce = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const pos = useMotionValue(0);
  const [active, setActive] = useState(0);
  const anim = useRef<AnimationPlaybackControls | null>(null);
  const cardW = useRef(320);
  const drag = useRef({ down: false, moved: false, startX: 0, startPos: 0, lastX: 0, lastT: 0, v: 0 });
  const wheelTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useMotionValueEvent(pos, 'change', (p) => setActive(mod(Math.round(p), COUNT)));

  // Card width drives how many pixels one step of drag or wheel is worth.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const measure = () => {
      const card = stage.querySelector<HTMLElement>('[data-index]');
      if (card) cardW.current = card.offsetWidth;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    return () => ro.disconnect();
  }, []);

  const goTo = useCallback(
    (target: number) => {
      anim.current?.stop();
      anim.current = animate(
        pos,
        target,
        reduce ? { duration: 0 } : { type: 'spring', stiffness: 140, damping: 24, mass: 0.9 },
      );
    },
    [pos, reduce],
  );

  /** Moves by whole steps from the nearest settled card. */
  const step = useCallback((dir: number) => goTo(Math.round(pos.get()) + dir), [goTo, pos]);

  /** Brings card i to the centre by the shortest way round. */
  const focusCard = useCallback((i: number) => goTo(pos.get() + offsetOf(i, pos.get())), [goTo, pos]);

  const stepPx = () => cardW.current * STEP_W;

  // Horizontal wheel / trackpad swipe moves the wheel; vertical scrolling is left to the page.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const onWheel = (e: WheelEvent) => {
      const dx = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
      if (!dx || Math.abs(dx) < Math.abs(e.deltaY) * (e.shiftKey ? 0 : 1)) return;
      e.preventDefault();
      anim.current?.stop();
      pos.set(pos.get() + dx / stepPx());
      if (wheelTimer.current) clearTimeout(wheelTimer.current);
      wheelTimer.current = setTimeout(() => goTo(Math.round(pos.get())), 140);
    };
    stage.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      stage.removeEventListener('wheel', onWheel);
      if (wheelTimer.current) clearTimeout(wheelTimer.current);
    };
  }, [goTo, pos]);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    anim.current?.stop();
    drag.current = { down: true, moved: false, startX: e.clientX, startPos: pos.get(), lastX: e.clientX, lastT: e.timeStamp, v: 0 };

    const onMove = (ev: globalThis.PointerEvent) => {
      const d = drag.current;
      if (!d.down) return;
      const dx = ev.clientX - d.startX;
      if (Math.abs(dx) > 6) d.moved = true;
      const dt = Math.max(1, ev.timeStamp - d.lastT);
      d.v = 0.8 * ((ev.clientX - d.lastX) / dt) + 0.2 * d.v;
      d.lastX = ev.clientX;
      d.lastT = ev.timeStamp;
      pos.set(d.startPos - dx / stepPx());
    };
    const onUp = () => {
      const d = drag.current;
      d.down = false;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      // A flick carries on a little, then settles on the nearest card.
      const projected = pos.get() - (d.v * 220) / stepPx();
      const start = Math.round(d.startPos);
      goTo(Math.max(start - 3, Math.min(start + 3, Math.round(projected))));
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  };

  const onCardClick = (e: MouseEvent<HTMLAnchorElement>, i: number) => {
    if (drag.current.moved) {
      e.preventDefault();
      drag.current.moved = false;
      return;
    }
    if (i !== active) {
      e.preventDefault();
      focusCard(i);
      return;
    }
    selectRole('investor');
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      step(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      step(1);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      stageRef.current?.querySelector<HTMLAnchorElement>(`[data-index="${active}"] a`)?.click();
    }
  };

  const current = items[active]!;

  return (
    <section id={opportunities.id} aria-labelledby="opps-title" className="relative overflow-hidden py-24 md:py-32">
      {/* Soft spotlight behind the centre card */}
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 size-[min(70rem,140vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(205,169,104,0.18),transparent)]"
      />

      <div className="container-wide relative flex flex-wrap items-end justify-between gap-6">
        <Reveal>
          <div className="flex items-center gap-4">
            <span aria-hidden className="h-px w-10 bg-gold" />
            <p className="eyebrow text-gold-dark">{opportunities.eyebrow}</p>
          </div>
          <h2 id="opps-title" className="mt-5 font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-tight">
            {opportunities.title}
          </h2>
        </Reveal>
        <div className="flex items-center gap-5">
          <p aria-hidden className="font-serif text-xl tabular-nums text-navy/60">
            <span className="text-navy">{String(active + 1).padStart(2, '0')}</span> / {String(COUNT).padStart(2, '0')}
          </p>
          <div className="flex items-center gap-2.5">
            {[
              { dir: -1, label: 'Previous sector', Icon: ArrowLeft },
              { dir: 1, label: 'Next sector', Icon: ArrowRight },
            ].map(({ dir, label, Icon }) => (
              <button
                key={dir}
                type="button"
                onClick={() => step(dir)}
                aria-label={label}
                className="grid size-12 place-items-center rounded-full border border-navy/20 bg-white/70 text-navy backdrop-blur transition-colors duration-300 hover:bg-navy hover:text-ivory"
              >
                <Icon aria-hidden strokeWidth={1.6} className="size-4" />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        ref={stageRef}
        data-arc-stage
        role="region"
        aria-roledescription="carousel"
        aria-label="Opportunity sectors"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        className={clsx(
          'relative mt-10 h-[calc(var(--card-w)*1.25+7.5rem)] cursor-grab touch-pan-y overflow-hidden select-none active:cursor-grabbing md:mt-14',
          '[--card-w:min(66vw,17rem)] md:[--card-w:clamp(16rem,22vw,21rem)]',
          '[mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]',
          'focus-visible:outline-offset-[-6px]',
        )}
      >
        {items.map((o, i) => (
          <ArcCard key={o.title} index={i} pos={pos} active={i === active} onCardClick={onCardClick} />
        ))}
      </div>

      <div className="container-wide relative mt-6 flex flex-col items-center text-center">
        <div aria-live="polite" className="min-h-12 max-w-md">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={current.title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: EASE_LUXE }}
              className="text-[0.9375rem] leading-relaxed text-muted"
            >
              <span className="sr-only">
                {active + 1} of {COUNT}: {current.title}.{' '}
              </span>
              {current.text}
            </motion.p>
          </AnimatePresence>
        </div>
        <p className="mt-6 text-xs tracking-wide text-navy/50 max-md:hidden">{opportunities.hint}</p>
        <p className="mt-2 text-[0.6875rem] text-muted/80">{opportunities.note}</p>
      </div>
    </section>
  );
}

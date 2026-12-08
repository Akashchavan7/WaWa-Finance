'use client';

import { useRef } from 'react';
import Image from 'next/image';
import clsx from 'clsx';
import { motion, useScroll } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { site } from '@/content/site';
import { EASE_LUXE, useScrollTransform } from '@/lib/motion';
import { IntentLink } from '@/components/ui/Pill';
import { Icon } from '@/components/ui/Icon';

const { hero } = site;

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1.1, ease: EASE_LUXE, delay },
});

function HeroArch({
  src,
  alt,
  position,
  className,
  delay,
  priority,
}: {
  src: string;
  alt: string;
  position: string;
  className?: string;
  delay: number;
  priority?: boolean;
}) {
  return (
    <div className={clsx('relative', className)}>
      <motion.div
        aria-hidden
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease: EASE_LUXE, delay: delay + 0.5 }}
        className="absolute -inset-2.5 rounded-t-[999px] border border-gold md:-inset-3"
      />
      <motion.div
        initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        transition={{ duration: 1.5, ease: EASE_LUXE, delay }}
        className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] bg-sand shadow-[0_40px_80px_-40px_rgba(11,17,30,0.55)]"
      >
        <motion.div
          initial={{ scale: 1.25 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2, ease: EASE_LUXE, delay }}
          className="absolute inset-0"
        >
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 26vw, 60vw"
            className="object-cover"
            style={{ objectPosition: position }}
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

/**
 * Parallax scrolling intro. On large screens the stage pins while the page scrolls normally
 * (native scroll, nothing intercepted); four layers drift at different rates, then the next
 * section slides up over it like a curtain.
 */
export function HeroIntro() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  const bgScale = useScrollTransform(p, [0, 1], [1.05, 1.22], 1);
  const bgY = useScrollTransform(p, [0, 1], [0, 140]);
  const textY = useScrollTransform(p, [0, 1], [0, -220]);
  const textOpacity = useScrollTransform(p, [0, 0.45, 0.75], [1, 1, 0], 1);
  const archBigY = useScrollTransform(p, [0, 1], [0, -260]);
  const archSmallY = useScrollTransform(p, [0, 1], [0, -420]);
  const ringRotate = useScrollTransform(p, [0, 1], [0, 90]);
  const veil = useScrollTransform(p, [0.3, 0.8], [0, 0.55]);

  return (
    <section ref={ref} id="top" aria-labelledby="hero-title" className="relative lg:h-[175svh]">
      <div className="relative overflow-hidden lg:sticky lg:top-0 lg:h-svh lg:min-h-[44rem]">
        {/* Layer 0: Sea Link photograph, slow drift + zoom */}
        <motion.div style={{ scale: bgScale, y: bgY }} className="absolute inset-0 origin-top">
          <motion.div
            initial={{ scale: 1.18, filter: 'blur(10px)' }}
            animate={{ scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 2.2, ease: EASE_LUXE }}
            className="absolute inset-0"
          >
            <Image
              src={hero.background.src}
              alt={hero.background.alt}
              fill
              priority
              sizes="100vw"
              className="object-cover object-[60%_center]"
            />
          </motion.div>
        </motion.div>

        {/* Layer 1: ivory wash for legibility */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-ivory via-ivory/90 to-ivory/40 lg:bg-gradient-to-r lg:from-ivory lg:via-ivory/80 lg:to-ivory/0"
        />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ivory/70 to-transparent" />

        {/* Layer 2: content */}
        <div className="container-wide relative grid gap-14 pt-32 pb-24 lg:h-full lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10 lg:pt-24 lg:pb-16">
          <motion.div style={{ y: textY, opacity: textOpacity }}>
            <motion.div {...rise(0.3)} className="flex items-center gap-4">
              <p className="eyebrow text-gold-dark">{hero.eyebrow}</p>
              <motion.span
                aria-hidden
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.4, ease: EASE_LUXE, delay: 0.9 }}
                className="h-px w-24 origin-left bg-gold"
              />
            </motion.div>

            <h1
              id="hero-title"
              className="mt-6 font-serif text-[clamp(3.2rem,7.4vw,7.75rem)] leading-[0.92] tracking-[-0.015em] text-navy"
            >
              {hero.titleLines.map((line, i) => (
                <span key={line} className="block overflow-hidden pb-[0.05em]">
                  <motion.span
                    className="block"
                    initial={{ y: '110%' }}
                    animate={{ y: '0%' }}
                    transition={{ duration: 1.2, ease: EASE_LUXE, delay: 0.45 + i * 0.12 }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
              <span className="block overflow-hidden pb-[0.14em]">
                <motion.em
                  className="block bg-gradient-to-r from-[#b48a43] via-gold to-[#9c7633] bg-clip-text text-transparent"
                  initial={{ y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 1.2, ease: EASE_LUXE, delay: 0.45 + hero.titleLines.length * 0.12 }}
                >
                  {hero.titleAccent}
                </motion.em>
              </span>
            </h1>

            <motion.p {...rise(1)} className="mt-7 max-w-lg text-base leading-relaxed text-navy/75 md:text-lg">
              {hero.text}
            </motion.p>

            <motion.div {...rise(1.15)} className="mt-9 flex flex-wrap gap-3">
              {hero.ctas.map((cta) => (
                <IntentLink key={cta.label} intent={cta.role} variant={cta.variant}>
                  {cta.label}
                </IntentLink>
              ))}
            </motion.div>

            <motion.ul
              {...rise(1.3)}
              aria-label="Funding routes"
              className="mt-12 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-navy/15"
            >
              {hero.pillars.map((p) => (
                <li key={p.title} className="flex items-center gap-3.5 sm:px-5 sm:first:pl-0">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-gold/50 bg-white/60 text-gold-dark backdrop-blur">
                    <Icon name={p.icon} className="size-5" />
                  </span>
                  <span>
                    <span className="block font-serif text-lg leading-tight text-navy">{p.title}</span>
                    <span className="block text-xs text-muted">{p.text}</span>
                  </span>
                </li>
              ))}
            </motion.ul>
          </motion.div>

          {/* Layer 3: arches, each on its own parallax rate */}
          <div className="relative mx-auto h-[26rem] w-full max-w-[36rem] sm:h-[34rem] lg:h-[min(80svh,46rem)]">
            <motion.div
              aria-hidden
              style={{ rotate: ringRotate }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.8, ease: EASE_LUXE, delay: 0.6 }}
              className="absolute top-[4%] left-[2%] size-[78%] rounded-full border border-dashed border-gold/50"
            />
            <motion.div style={{ y: archBigY }} className="absolute top-0 right-0 w-[64%]">
              <HeroArch {...hero.portraits[0]} delay={0.5} priority />
            </motion.div>
            <motion.div style={{ y: archSmallY }} className="absolute bottom-0 left-0 w-[44%]">
              <HeroArch {...hero.portraits[1]} delay={0.75} />
            </motion.div>
            <motion.div style={{ y: archSmallY }} className="absolute right-[2%] bottom-[6%] hidden sm:block">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: EASE_LUXE, delay: 1.5 }}
                className="flex items-center gap-3 rounded-2xl border border-white/60 bg-white/70 px-4 py-3 shadow-[0_20px_50px_-25px_rgba(11,17,30,0.5)] backdrop-blur-md"
              >
              <span className="grid size-9 place-items-center rounded-full bg-navy text-gold">
                <ShieldCheck aria-hidden strokeWidth={1.5} className="size-4" />
              </span>
              <span className="text-xs leading-snug">
                <span className="block font-semibold text-navy">Terms first</span>
                <span className="block text-muted">Risks stated plainly</span>
              </span>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Scroll cue (desktop) */}
        <motion.div
          aria-hidden
          style={{ opacity: textOpacity }}
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 lg:flex"
        >
          <span className="eyebrow text-[0.5625rem] text-navy/60">Scroll</span>
          <span className="relative h-10 w-px overflow-hidden bg-navy/15">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-cue_2s_ease-in-out_infinite] bg-gold-dark motion-reduce:animate-none" />
          </span>
        </motion.div>

        {/* Veil that deepens as the next section rises over the pinned stage */}
        <motion.div aria-hidden style={{ opacity: veil }} className="pointer-events-none absolute inset-0 bg-navy" />
      </div>
    </section>
  );
}

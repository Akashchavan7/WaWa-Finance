'use client';

import { motion } from 'framer-motion';
import { site } from '@/content/site';
import { EASE_LUXE } from '@/lib/motion';
import { IntentLink } from '@/components/ui/Pill';
import { ArchImage } from '@/components/ui/ArchImage';

const { hero } = site;

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, ease: EASE_LUXE, delay },
});

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="border-b border-line">
      <div className="container-wide grid min-h-[100svh] items-center gap-16 pt-28 pb-20 md:pt-32 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:pb-24">
        <div>
          <motion.p {...rise(0.15)} className="eyebrow text-gold-dark">
            {hero.eyebrow}
          </motion.p>

          <h1
            id="hero-title"
            className="mt-6 font-serif text-[clamp(3.6rem,9.5vw,9rem)] leading-[0.9] font-normal tracking-[-0.01em] text-navy"
          >
            {hero.titleLines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className="block"
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{ duration: 1.1, ease: EASE_LUXE, delay: 0.25 + i * 0.12 }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
            <span className="block overflow-hidden pb-[0.12em]">
              <motion.em
                className="block text-gold-dark"
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 1.1, ease: EASE_LUXE, delay: 0.25 + hero.titleLines.length * 0.12 }}
              >
                {hero.titleAccent}
              </motion.em>
            </span>
          </h1>

          <motion.p {...rise(0.85)} className="mt-8 max-w-md text-base leading-relaxed text-muted md:text-[1.0625rem]">
            {hero.text}
          </motion.p>

          <motion.div {...rise(1)} className="mt-10 flex flex-wrap gap-3">
            {hero.ctas.map((cta) => (
              <IntentLink key={cta.label} intent={cta.role} variant={cta.variant}>
                {cta.label}
              </IntentLink>
            ))}
          </motion.div>
        </div>

        <ArchImage
          src={hero.image.src}
          alt={hero.image.alt}
          priority
          entrance="load"
          entranceDelay={0.35}
          parallax={60}
          position="center 30%"
          sizes="(min-width: 1024px) 40vw, 90vw"
          className="mx-auto w-full max-w-[34rem] lg:mr-0"
        />
      </div>
    </section>
  );
}

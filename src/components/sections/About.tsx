'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import { site } from '@/content/site';
import { useScrollTransform } from '@/lib/motion';
import { Icon } from '@/components/ui/Icon';
import { IntentLink } from '@/components/ui/Pill';
import { Reveal } from '@/components/ui/Reveal';

const { about } = site;

/**
 * Clear, light About section: readable copy on ivory beside an arch-shaped photograph
 * that widens and settles as it scrolls into view.
 */
export function About() {
  const figureRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: enter } = useScroll({ target: figureRef, offset: ['start end', 'center center'] });
  const { scrollYProgress: through } = useScroll({ target: figureRef, offset: ['start end', 'end start'] });

  const side = useScrollTransform(enter, [0, 1], [14, 0], 0, true);
  const clipPath = useTransform(side, (s) => `inset(0% ${s}% 0% ${s}% round 999px 999px 1.75rem 1.75rem)`);
  const imageScale = useScrollTransform(through, [0, 1], [1.22, 1.02], 1.05);
  const imageY = useScrollTransform(through, [0, 1], [-30, 30]);
  const bannerY = useScrollTransform(through, [0, 1], [40, -40]);

  return (
    <section id={about.id} aria-labelledby="about-title" className="relative overflow-hidden py-24 md:py-36">
      <div className="container-wide grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal>
            <div className="flex items-center gap-4">
              <span aria-hidden className="h-px w-10 bg-gold" />
              <p className="eyebrow text-gold-dark">{about.eyebrow}</p>
            </div>
            <h2 id="about-title" className="mt-5 font-serif text-[clamp(2.75rem,5.2vw,5rem)] leading-[1] text-navy">
              <span className="text-gold-dark italic">{about.title}</span> {about.titleAccent}
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-7 font-serif text-[1.5rem] leading-snug text-navy md:text-[1.85rem]">{about.lead}</p>
            <p className="mt-5 max-w-lg text-[0.9375rem] leading-relaxed text-muted md:text-base">{about.text}</p>
          </Reveal>

          <ul className="mt-10 grid gap-3 sm:grid-cols-2">
            {about.principles.map((pr, i) => (
              <Reveal
                as="li"
                key={pr.label}
                delay={0.15 + i * 0.06}
                y={16}
                className="flex items-center gap-3.5 rounded-2xl border border-line bg-white/60 px-4 py-3.5 shadow-[0_12px_30px_-24px_rgba(11,17,30,0.45)]"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-navy text-gold">
                  <Icon name={pr.icon} className="size-[1.125rem]" />
                </span>
                <span className="text-sm font-medium text-navy">{pr.label}</span>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.3}>
            <IntentLink intent="seeker" variant="solid" className="mt-10">
              {about.cta}
            </IntentLink>
          </Reveal>
        </div>

        <div ref={figureRef} className="relative lg:col-span-7">
          <motion.div
            style={{ clipPath }}
            className="relative aspect-[4/5] overflow-hidden bg-navy sm:aspect-[5/5] lg:aspect-[6/7]"
          >
            <motion.div style={{ scale: imageScale, y: imageY }} className="absolute inset-0">
              <Image
                src={about.image.src}
                alt={about.image.alt}
                fill
                sizes="(min-width: 1024px) 55vw, 100vw"
                className="object-cover object-[60%_35%]"
              />
            </motion.div>
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy/55 via-navy/0 to-navy/0" />
          </motion.div>

          {/* Banner card, drifting slightly against the photograph */}
          <motion.div
            style={{ y: bannerY }}
            className="on-dark relative z-10 mx-4 -mt-16 rounded-[1.5rem] bg-navy p-6 text-ivory shadow-[0_40px_80px_-40px_rgba(11,17,30,0.8)] sm:mx-10 md:p-8 lg:absolute lg:bottom-12 lg:-left-16 lg:mx-0 lg:mt-0 lg:max-w-sm"
          >
            <span aria-hidden className="block h-px w-10 bg-gold" />
            <p className="mt-4 font-serif text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.05] italic">{about.banner}</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

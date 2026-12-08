'use client';

import Image from 'next/image';
import clsx from 'clsx';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { site } from '@/content/site';
import { EASE_LUXE } from '@/lib/motion';
import { IntentLink } from '@/components/ui/Pill';
import { SpotlightCard } from '@/components/ui/SpotlightCard';

const BARS = [22, 30, 26, 40, 36, 52, 48, 66, 74, 92];

/** Decorative gold bars and a line that draws itself when the card enters view. */
function GoldChart() {
  const line = BARS.map((h, i) => `${i === 0 ? 'M' : 'L'} ${14 + i * 30} ${150 - h * 1.25}`).join(' ');
  return (
    <svg viewBox="0 0 310 170" aria-hidden className="h-full w-full">
      <defs>
        <linearGradient id="bar-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E3C58C" stopOpacity="0.95" />
          <stop offset="1" stopColor="#CDA968" stopOpacity="0.05" />
        </linearGradient>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      {BARS.map((h, i) => (
        <motion.rect
          key={i}
          x={6 + i * 30}
          width="16"
          rx="2"
          fill="url(#bar-gold)"
          initial={{ height: 0, y: 160 }}
          whileInView={{ height: h * 1.25, y: 160 - h * 1.25 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1, ease: EASE_LUXE, delay: 0.2 + i * 0.06 }}
        />
      ))}
      <motion.path
        d={line}
        fill="none"
        stroke="#E3C58C"
        strokeWidth="2"
        filter="url(#glow)"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.8, ease: EASE_LUXE, delay: 0.6 }}
      />
    </svg>
  );
}

export function Audiences() {
  return (
    <section
      aria-label="Who we work with"
      className="relative z-10 -mt-10 rounded-t-[2rem] bg-ivory pt-14 pb-24 shadow-[0_-30px_60px_-30px_rgba(11,17,30,0.35)] md:pb-32 lg:-mt-[45svh] lg:rounded-t-[3rem] lg:pt-20"
    >
      <div className="container-wide grid gap-6 lg:grid-cols-2 lg:gap-8">
        {site.audiences.map((a, i) => {
          const dark = a.tone === 'dark';
          return (
            <motion.div
              key={a.id}
              id={a.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 1, ease: EASE_LUXE, delay: i * 0.12 }}
            >
              <SpotlightCard
                glow={dark ? 'rgba(205,169,104,0.22)' : 'rgba(205,169,104,0.25)'}
                className={clsx(
                  'flex h-full min-h-[30rem] rounded-[1.75rem] border',
                  dark
                    ? 'on-dark border-gold/20 bg-gradient-to-br from-navy via-[#101a2e] to-navy text-ivory'
                    : 'border-line bg-gradient-to-br from-white to-[#fbf8f2] text-navy',
                )}
              >
                {/* Right-hand visual */}
                <div aria-hidden={!a.image} className="absolute inset-y-0 right-0 w-[58%] max-sm:w-full max-sm:opacity-30">
                  {a.image ? (
                    <div className="relative h-full w-full transition-transform duration-[1400ms] ease-[var(--ease-luxe)] group-hover/spot:scale-[1.04]">
                      <Image
                        src={a.image.src}
                        alt={a.image.alt}
                        fill
                        sizes="(min-width: 1024px) 28vw, 60vw"
                        className="object-cover object-[60%_center]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-white via-white/50 to-white/0" />
                    </div>
                  ) : (
                    <div className="absolute inset-x-6 bottom-10 h-[60%]">
                      <GoldChart />
                    </div>
                  )}
                </div>

                <div className="relative z-10 flex max-w-[24rem] flex-col justify-center p-8 md:p-12">
                  <p className={clsx('eyebrow', dark ? 'text-gold' : 'text-gold-dark')}>{a.eyebrow}</p>
                  <h2 className="mt-5 font-serif text-[clamp(2.25rem,3.6vw,3.25rem)] leading-[1.02]">
                    {a.title}
                    <br />
                    <em className={dark ? 'text-gold' : 'text-gold-dark'}>{a.titleAccent}</em>
                  </h2>
                  <p className={clsx('mt-5 text-[0.9375rem] leading-relaxed', dark ? 'text-ivory/70' : 'text-muted')}>
                    {a.text}
                  </p>
                  <ul className="mt-6 space-y-2.5">
                    {a.points.map((pt) => (
                      <li key={pt} className="flex items-center gap-3 text-sm">
                        <span
                          className={clsx(
                            'grid size-5 shrink-0 place-items-center rounded-full',
                            dark ? 'bg-gold text-navy' : 'bg-navy text-gold',
                          )}
                        >
                          <Check aria-hidden strokeWidth={2.5} className="size-3" />
                        </span>
                        <span className={dark ? 'text-ivory/85' : 'text-navy/85'}>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <IntentLink intent={a.cta.role} variant="gold" className="mt-8 self-start">
                    {a.cta.label}
                  </IntentLink>
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

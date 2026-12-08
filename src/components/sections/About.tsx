'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, useMotionValue, useScroll, useTransform } from 'framer-motion';
import { site } from '@/content/site';
import { useIsMobile, useScrollTransform } from '@/lib/motion';
import { Icon } from '@/components/ui/Icon';
import { IntentLink } from '@/components/ui/Pill';

const { about } = site;

/**
 * Zoom-through scene. The stage pins while the page scrolls natively:
 * an arch-shaped window onto the Gateway of India opens to full bleed, the headline
 * splits apart around it, then the About copy settles in over the photograph.
 * Reduced motion: the scene is not pinned and shows its final state.
 */
export function About() {
  const ref = useRef<HTMLElement>(null);
  const mobile = useIsMobile();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  // Mask: from a centred arch to the full viewport. `closed` is 1 at the start and 0 when fully open.
  const closed = useScrollTransform(p, [0, 0.5], [1, 0], 0, true);
  const shape = useRef({ top: 16, side: 36, bottom: 10 });
  const shapeTick = useMotionValue(0);
  useEffect(() => {
    shape.current = mobile ? { top: 22, side: 12, bottom: 18 } : { top: 16, side: 36, bottom: 10 };
    shapeTick.set(shapeTick.get() + 1);
  }, [mobile, shapeTick]);
  const clipPath = useTransform([closed, shapeTick], ([c = 0]: number[]) => {
    const { top, side, bottom } = shape.current;
    const r = 999 * Math.min(1, c * 8);
    return `inset(${top * c}% ${side * c}% ${bottom * c}% ${side * c}% round ${r}px ${r}px 0 0)`;
  });
  const imageScale = useScrollTransform(p, [0, 0.6], [1.35, 1], 1, true);

  // Headline halves slide apart and fade as the window opens.
  const leftX = useScrollTransform(p, [0, 0.45], [0, -45], -45, true);
  const rightX = useScrollTransform(p, [0, 0.45], [0, 45], 45, true);
  const headOpacity = useScrollTransform(p, [0, 0.3, 0.45], [1, 1, 0], 0, true);
  const leftXvw = useTransform(leftX, (v) => `${v}vw`);
  const rightXvw = useTransform(rightX, (v) => `${v}vw`);

  // Copy arrives once the photograph fills the screen.
  const veil = useScrollTransform(p, [0.4, 0.62], [0, 1], 1, true);
  const contentOpacity = useScrollTransform(p, [0.55, 0.72], [0, 1], 1, true);
  const contentY = useScrollTransform(p, [0.55, 0.75], [60, 0], 0, true);
  const pointerEvents = useTransform(contentOpacity, (o) => (o > 0.6 ? 'auto' : 'none'));

  return (
    <section
      ref={ref}
      id={about.id}
      aria-labelledby="about-title"
      className="relative h-[260svh] bg-ivory motion-reduce:h-auto"
    >
      <div className="sticky top-0 h-svh min-h-[40rem] overflow-hidden motion-reduce:relative motion-reduce:h-auto motion-reduce:min-h-svh">
        {/* Split headline, behind the window */}
        <motion.div
          aria-hidden
          style={{ opacity: headOpacity }}
          className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center font-serif text-[clamp(2.5rem,6vw,7rem)] leading-[0.95] text-navy italic lg:flex-row lg:gap-[32vw]"
        >
          <motion.span style={{ x: leftXvw }} className="text-center max-lg:-translate-y-[34svh] lg:flex-1 lg:text-right">
            Built for <br className="max-lg:hidden" />
            India&apos;s
          </motion.span>
          <motion.span style={{ x: rightXvw }} className="max-lg:translate-y-[36svh] lg:flex-1">
            ambition.
          </motion.span>
        </motion.div>

        {/* The window */}
        <motion.div style={{ clipPath }} className="absolute inset-0 bg-navy">
          <motion.div style={{ scale: imageScale }} className="absolute inset-0">
            <Image src={about.image.src} alt={about.image.alt} fill sizes="100vw" className="object-cover object-[60%_35%]" />
          </motion.div>
          <motion.div
            aria-hidden
            style={{ opacity: veil }}
            className="absolute inset-0 bg-gradient-to-t from-navy via-navy/85 to-navy/40 lg:bg-gradient-to-r lg:from-navy lg:via-navy/75 lg:to-navy/5"
          />
        </motion.div>

        {/* About copy */}
        <motion.div
          style={{ opacity: contentOpacity, y: contentY, pointerEvents }}
          className="on-dark absolute inset-0 text-ivory"
        >
          <div className="container-wide grid h-full items-center gap-10 py-24 lg:grid-cols-2">
            <div className="max-w-xl">
              <div className="flex items-center gap-4">
                <span aria-hidden className="h-px w-10 bg-gold" />
                <p className="eyebrow text-gold">{about.eyebrow}</p>
              </div>
              <h2 id="about-title" className="mt-5 font-serif text-[clamp(2.5rem,5.2vw,4.75rem)] leading-[1.02]">
                <span className="text-gold">{about.title}</span> {about.titleAccent}
              </h2>
              <p className="mt-5 font-serif text-xl leading-snug text-ivory/90 md:text-[1.75rem]">{about.lead}</p>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/70 md:text-[0.9375rem]">{about.text}</p>
              <ul className="mt-8 grid gap-x-8 gap-y-3.5 sm:grid-cols-2 md:gap-y-5">
                {about.principles.map((pr) => (
                  <li key={pr.label} className="flex items-center gap-3.5">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full border border-gold/40 bg-ivory/5 text-gold backdrop-blur">
                      <Icon name={pr.icon} className="size-[1.125rem]" />
                    </span>
                    <span className="text-sm text-ivory/85">{pr.label}</span>
                  </li>
                ))}
              </ul>
              <IntentLink intent="seeker" variant="outline-light" className="mt-9">
                Talk to us
              </IntentLink>
            </div>
            <p className="hidden self-end justify-self-end text-right font-serif text-[clamp(2.75rem,5vw,5.5rem)] leading-[1] italic drop-shadow-[0_2px_30px_rgba(11,17,30,0.6)] lg:block">
              {about.banner}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

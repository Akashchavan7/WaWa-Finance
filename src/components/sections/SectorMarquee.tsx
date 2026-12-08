'use client';

import { useRef, type ReactNode } from 'react';
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { site } from '@/content/site';
import { Icon } from '@/components/ui/Icon';

const wrap = (min: number, max: number, v: number) => {
  const range = max - min;
  return ((((v - min) % range) + range) % range) + min;
};

/** A row that drifts on its own and speeds up / flips direction with scroll velocity. */
function VelocityRow({ children, baseVelocity }: { children: ReactNode; baseVelocity: number }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const boost = useTransform(smooth, [0, 1000], [0, 4], { clamp: false });
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const direction = useRef(1);
  const reduce = useReducedMotion();

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let moveBy = direction.current * baseVelocity * (delta / 1000);
    const b = boost.get();
    if (b < 0) direction.current = -1;
    else if (b > 0) direction.current = 1;
    moveBy += direction.current * moveBy * b;
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className="flex overflow-hidden whitespace-nowrap">
      <motion.div style={{ x }} className="flex shrink-0 items-center">
        {children}
        {children}
      </motion.div>
    </div>
  );
}

export function SectorMarquee() {
  const items = site.marquee;
  return (
    <section aria-label="Sectors we look at" className="on-dark overflow-hidden bg-navy py-14 text-ivory md:py-20">
      <p className="sr-only">{items.map((i) => i.label).join(', ')}</p>
      <div aria-hidden className="space-y-4 [mask-image:linear-gradient(90deg,transparent,#000_6%,#000_94%,transparent)] md:space-y-6">
        <VelocityRow baseVelocity={-2.2}>
          {items.map((item) => (
            <span key={item.label} className="flex items-center gap-5 px-8 md:gap-7 md:px-12">
              <Icon name={item.icon} className="size-8 text-gold md:size-12" />
              <span className="font-serif text-5xl md:text-8xl">{item.label}</span>
              <span className="ml-8 size-2 rotate-45 bg-gold/70 md:ml-12" />
            </span>
          ))}
        </VelocityRow>
        <VelocityRow baseVelocity={2.2}>
          {['Invest', 'Fund', 'Grow', 'Invest', 'Fund', 'Grow'].map((w, i) => (
            <span
              key={i}
              className="px-8 font-serif text-5xl text-transparent italic [-webkit-text-stroke:1px_rgba(205,169,104,0.7)] md:px-12 md:text-8xl"
            >
              {w} ·
            </span>
          ))}
        </VelocityRow>
      </div>
    </section>
  );
}

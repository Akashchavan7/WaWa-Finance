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

const WORDS = ['Invest', 'Fund', 'Grow'];

/** Two tapes tilted against each other (a shallow X that meets at the edge), so both rows stay readable. */
export function SectorMarquee() {
  const items = site.marquee;
  return (
    <section
      aria-label="Sectors we look at"
      className="relative h-[15rem] overflow-hidden bg-ivory md:h-[21rem]"
    >
      <p className="sr-only">{items.map((i) => i.label).join(', ')}</p>

      <div aria-hidden className="absolute inset-0 flex items-center justify-center [mask-image:linear-gradient(90deg,transparent,#000_5%,#000_95%,transparent)]">
        {/* Navy tape, tilted up to the right; the two converge and touch at the left edge */}
        <div className="on-dark absolute left-[-5%] w-[110%] -translate-y-[62%] -rotate-[2deg] bg-navy py-4 text-ivory shadow-[0_30px_60px_-30px_rgba(11,17,30,0.7)] md:py-6">
          <VelocityRow baseVelocity={-2}>
            {items.map((item) => (
              <span key={item.label} className="flex items-center gap-4 px-6 md:gap-5 md:px-9">
                <Icon name={item.icon} className="size-6 text-gold md:size-9" />
                <span className="font-serif text-3xl md:text-6xl">{item.label}</span>
                <span className="ml-6 size-1.5 rotate-45 bg-gold md:ml-9 md:size-2" />
              </span>
            ))}
          </VelocityRow>
        </div>

        {/* Gold tape, tilted down to the right */}
        <div className="absolute left-[-5%] w-[110%] translate-y-[62%] rotate-[2deg] bg-gradient-to-r from-[#e3c58c] via-gold to-[#c19a55] py-3 text-navy shadow-[0_24px_50px_-24px_rgba(125,92,34,0.8)] md:py-5">
          <VelocityRow baseVelocity={2}>
            {[0, 1, 2, 3].flatMap((r) =>
              WORDS.map((w) => (
                <span key={`${r}-${w}`} className="flex items-center gap-6 px-6 md:gap-9 md:px-9">
                  <span className="font-serif text-3xl italic md:text-6xl">{w}</span>
                  <span className="size-1.5 rounded-full bg-navy/70 md:size-2" />
                </span>
              )),
            )}
          </VelocityRow>
        </div>
      </div>
    </section>
  );
}

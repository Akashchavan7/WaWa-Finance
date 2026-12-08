'use client';

import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';

/** Thin gold bar across the top that tracks page scroll. Read-only: never drives scrolling. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reduce = useReducedMotion();
  const smooth = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gold"
      style={{ scaleX: reduce ? scrollYProgress : smooth }}
    />
  );
}

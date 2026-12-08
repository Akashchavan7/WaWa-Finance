'use client';

import { useEffect, useRef, useSyncExternalStore } from 'react';
import { useMotionValue, useReducedMotion, useTransform, type MotionValue } from 'framer-motion';

export const EASE_LUXE = [0.22, 1, 0.36, 1] as const;

const MOBILE_QUERY = '(max-width: 1023px)';

function subscribeMobile(onChange: () => void) {
  const mql = window.matchMedia(MOBILE_QUERY);
  mql.addEventListener('change', onChange);
  return () => mql.removeEventListener('change', onChange);
}

/** True below the lg breakpoint, where parallax is toned down. */
export function useIsMobile() {
  return useSyncExternalStore(
    subscribeMobile,
    () => window.matchMedia(MOBILE_QUERY).matches,
    () => false,
  );
}

/** 1 on desktop, 0.35 on small screens (unless full is set), 0 for reduced motion. */
export function useMotionFactor(full = false) {
  const reduce = useReducedMotion();
  const mobile = useIsMobile();
  return reduce ? 0 : mobile && !full ? 0.35 : 1;
}

function lerpRange(input: readonly number[], output: readonly number[], v: number) {
  if (v <= input[0]!) return output[0]!;
  for (let i = 1; i < input.length; i++) {
    if (v <= input[i]!) {
      const t = (v - input[i - 1]!) / (input[i]! - input[i - 1]!);
      return output[i - 1]! + (output[i]! - output[i - 1]!) * t;
    }
  }
  return output[output.length - 1]!;
}

/**
 * Scroll-linked transform whose effect is scaled by the motion factor:
 * the output eases toward `neutral` on small screens and sits at `neutral` for reduced motion.
 */
export function useScrollTransform(
  progress: MotionValue<number>,
  input: readonly number[],
  output: readonly number[],
  neutral = 0,
  /** Scroll scenes (masks, pinned reveals) keep their full range on mobile. */
  full = false,
) {
  const factor = useMotionFactor(full);
  const factorRef = useRef(factor);
  // Bumped when the factor changes (hydration, resize, motion setting) so the output recomputes
  // even if the page has not scrolled since.
  const tick = useMotionValue(0);
  useEffect(() => {
    factorRef.current = factor;
    tick.set(tick.get() + 1);
  }, [factor, tick]);
  return useTransform([progress, tick], ([v]: number[]) => neutral + (lerpRange(input, output, v!) - neutral) * factorRef.current);
}

/** Maps 0→1 scroll progress to a vertical offset of ±distance px. */
export function useParallax(progress: MotionValue<number>, distance: number) {
  return useScrollTransform(progress, [0, 1], [-distance, distance]);
}

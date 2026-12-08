'use client';

import { useEffect, useRef, useSyncExternalStore } from 'react';
import { useReducedMotion, useTransform, type MotionValue } from 'framer-motion';

export const EASE_LUXE = [0.22, 1, 0.36, 1] as const;

const MOBILE_QUERY = '(max-width: 767px)';

function subscribeMobile(onChange: () => void) {
  const mql = window.matchMedia(MOBILE_QUERY);
  mql.addEventListener('change', onChange);
  return () => mql.removeEventListener('change', onChange);
}

export function useIsMobile() {
  return useSyncExternalStore(
    subscribeMobile,
    () => window.matchMedia(MOBILE_QUERY).matches,
    () => false,
  );
}

/**
 * Maps a 0→1 scroll progress to a vertical offset of ±distance px.
 * Parallax is cut to a third on small screens and switched off for reduced motion.
 */
export function useParallax(progress: MotionValue<number>, distance: number) {
  const reduce = useReducedMotion();
  const mobile = useIsMobile();
  const amount = reduce ? 0 : mobile ? distance * 0.35 : distance;

  const amountRef = useRef(amount);
  useEffect(() => {
    amountRef.current = amount;
  }, [amount]);

  return useTransform(progress, (v) => (v * 2 - 1) * amountRef.current);
}

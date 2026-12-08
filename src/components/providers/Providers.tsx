'use client';

import type { ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';
import { EnquiryIntentProvider } from './EnquiryIntent';

export function Providers({ children }: { children: ReactNode }) {
  return (
    // reducedMotion="user" drops transform animations for visitors who ask for less motion.
    <MotionConfig reducedMotion="user">
      <EnquiryIntentProvider>{children}</EnquiryIntentProvider>
    </MotionConfig>
  );
}

'use client';

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import type { EnquiryRole } from '@/content/site';

type Intent = { role: EnquiryRole; nonce: number } | null;

type EnquiryIntentValue = {
  intent: Intent;
  selectRole: (role: EnquiryRole) => void;
};

const EnquiryIntentContext = createContext<EnquiryIntentValue | null>(null);

/** Lets any CTA on the page preselect the enquiry form's seeker / investor toggle. */
export function EnquiryIntentProvider({ children }: { children: ReactNode }) {
  const [intent, setIntent] = useState<Intent>(null);
  const selectRole = useCallback((role: EnquiryRole) => {
    // nonce makes a repeat click on the same CTA still reach the form.
    setIntent((prev) => ({ role, nonce: (prev?.nonce ?? 0) + 1 }));
  }, []);
  const value = useMemo(() => ({ intent, selectRole }), [intent, selectRole]);
  return <EnquiryIntentContext.Provider value={value}>{children}</EnquiryIntentContext.Provider>;
}

export function useEnquiryIntent() {
  const ctx = useContext(EnquiryIntentContext);
  if (!ctx) throw new Error('useEnquiryIntent must be used inside EnquiryIntentProvider');
  return ctx;
}

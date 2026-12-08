'use client';

import { useId, useState, type FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';
import { site } from '@/content/site';
import { subscribeSchema } from '@/lib/subscribe-schema';

const { newsletter } = site.footer;

export function Newsletter() {
  const id = useId();
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'invalid' | 'error'>('idle');

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get('email');
    const parsed = subscribeSchema.safeParse({ email });
    if (!parsed.success) {
      setState('invalid');
      return;
    }
    setState('sending');
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      setState(res.ok ? 'done' : res.status === 422 ? 'invalid' : 'error');
    } catch {
      setState('error');
    }
  };

  return (
    <div>
      <p className="font-serif text-xl text-ivory">{newsletter.title}</p>
      <p className="mt-2 text-sm text-ivory/60">{newsletter.text}</p>
      <form onSubmit={onSubmit} noValidate className="mt-5">
        <label htmlFor={id} className="sr-only">
          Email address
        </label>
        <div className="flex items-center rounded-full border border-ivory/20 bg-ivory/5 p-1.5 pl-5 transition-colors focus-within:border-gold">
          <input
            id={id}
            name="email"
            type="email"
            autoComplete="email"
            placeholder={newsletter.placeholder}
            aria-invalid={state === 'invalid'}
            aria-describedby={`${id}-msg`}
            className="min-w-0 flex-1 bg-transparent text-sm text-ivory placeholder:text-ivory/40 focus:outline-none"
          />
          <button
            type="submit"
            disabled={state === 'sending'}
            aria-label="Subscribe"
            className="grid size-10 shrink-0 place-items-center rounded-full bg-gold text-navy transition-transform hover:scale-105 disabled:opacity-60"
          >
            <ArrowRight aria-hidden strokeWidth={1.8} className="size-4" />
          </button>
        </div>
        <p id={`${id}-msg`} aria-live="polite" className="mt-2 min-h-5 text-xs">
          {state === 'done' && <span className="text-gold">{newsletter.success}</span>}
          {state === 'invalid' && <span className="text-red-300">{newsletter.error}</span>}
          {state === 'error' && <span className="text-red-300">Something went wrong. Please try again.</span>}
        </p>
      </form>
    </div>
  );
}

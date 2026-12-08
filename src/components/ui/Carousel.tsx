'use client';

/**
 * Carousel primitives in the shape of the shadcn/ui Carousel (Embla under the hood),
 * the same base the 21st.dev "Gallery" carousels are built on.
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type HTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import clsx from 'clsx';
import useEmblaCarousel, { type UseEmblaCarouselType } from 'embla-carousel-react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

type EmblaApi = UseEmblaCarouselType[1];
type EmblaOptions = Parameters<typeof useEmblaCarousel>[0];

type CarouselState = {
  viewportRef: UseEmblaCarouselType[0];
  api: EmblaApi;
  canPrev: boolean;
  canNext: boolean;
  selected: number;
  snaps: number[];
  progress: number;
  prev: () => void;
  next: () => void;
  goTo: (i: number) => void;
};

const CarouselContext = createContext<CarouselState | null>(null);

export function useCarousel() {
  const ctx = useContext(CarouselContext);
  if (!ctx) throw new Error('useCarousel must be used inside <Carousel>');
  return ctx;
}

export function Carousel({
  options,
  label,
  className,
  children,
}: {
  options?: EmblaOptions;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const [viewportRef, api] = useEmblaCarousel({ align: 'start', containScroll: 'trimSnaps', ...options });
  const [state, setState] = useState({ canPrev: false, canNext: false, selected: 0, snaps: [] as number[] });
  const [progress, setProgress] = useState(0);

  const sync = useCallback((a: NonNullable<EmblaApi>) => {
    setState({
      canPrev: a.canScrollPrev(),
      canNext: a.canScrollNext(),
      selected: a.selectedScrollSnap(),
      snaps: a.scrollSnapList(),
    });
  }, []);

  useEffect(() => {
    if (!api) return;
    const onScroll = () => setProgress(Math.max(0, Math.min(1, api.scrollProgress())));
    const onSelect = () => sync(api);
    // Subscribing to Embla events; the initial values arrive via the 'init' event.
    api.on('init', onSelect).on('reInit', onSelect).on('select', onSelect).on('scroll', onScroll);
    api.on('reInit', onScroll);
    return () => {
      api.off('init', onSelect).off('reInit', onSelect).off('select', onSelect).off('scroll', onScroll);
      api.off('reInit', onScroll);
    };
  }, [api, sync]);

  // Embla may already be initialised before the effect above subscribed.
  useEffect(() => {
    if (!api) return;
    const id = requestAnimationFrame(() => {
      sync(api);
      setProgress(Math.max(0, Math.min(1, api.scrollProgress())));
    });
    return () => cancelAnimationFrame(id);
  }, [api, sync]);

  const prev = useCallback(() => api?.scrollPrev(), [api]);
  const next = useCallback(() => api?.scrollNext(), [api]);
  const goTo = useCallback((i: number) => api?.scrollTo(i), [api]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    }
  };

  return (
    <CarouselContext.Provider value={{ viewportRef, api, ...state, progress, prev, next, goTo }}>
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label={label}
        onKeyDownCapture={onKeyDown}
        className={clsx('relative', className)}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  );
}

export function CarouselContent({ className, children }: { className?: string; children: ReactNode }) {
  const { viewportRef } = useCarousel();
  return (
    <div ref={viewportRef} className="overflow-hidden">
      <div className={clsx('flex touch-pan-y', className)}>{children}</div>
    </div>
  );
}

export function CarouselItem({ className, children, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div role="group" aria-roledescription="slide" className={clsx('min-w-0 shrink-0 grow-0', className)} {...rest}>
      {children}
    </div>
  );
}

const arrowBtn =
  'grid size-12 place-items-center rounded-full border transition-[background-color,color,border-color,opacity] duration-300 disabled:pointer-events-none disabled:opacity-30';

export function CarouselPrev({ className, tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' }) {
  const { prev, canPrev } = useCarousel();
  return (
    <button
      type="button"
      onClick={prev}
      disabled={!canPrev}
      aria-label="Previous slides"
      className={clsx(
        arrowBtn,
        tone === 'dark'
          ? 'border-navy/20 bg-white/70 text-navy backdrop-blur hover:bg-navy hover:text-ivory'
          : 'border-ivory/30 text-ivory hover:bg-ivory hover:text-navy',
        className,
      )}
    >
      <ArrowLeft aria-hidden strokeWidth={1.6} className="size-4" />
    </button>
  );
}

export function CarouselNext({ className, tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' }) {
  const { next, canNext } = useCarousel();
  return (
    <button
      type="button"
      onClick={next}
      disabled={!canNext}
      aria-label="Next slides"
      className={clsx(
        arrowBtn,
        tone === 'dark'
          ? 'border-navy/20 bg-white/70 text-navy backdrop-blur hover:bg-navy hover:text-ivory'
          : 'border-ivory/30 text-ivory hover:bg-ivory hover:text-navy',
        className,
      )}
    >
      <ArrowRight aria-hidden strokeWidth={1.6} className="size-4" />
    </button>
  );
}

/** Thin gold bar showing how far through the carousel the visitor is. */
export function CarouselProgress({ className }: { className?: string }) {
  const { progress, snaps } = useCarousel();
  const visible = snaps.length > 1;
  const width = visible ? Math.max(1 / snaps.length, progress) : 1;
  return (
    <div aria-hidden className={clsx('h-px w-full bg-navy/15', className)}>
      <div className="h-px bg-gold-dark transition-[width] duration-150" style={{ width: `${width * 100}%` }} />
    </div>
  );
}

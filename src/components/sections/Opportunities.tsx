'use client';

import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import { site } from '@/content/site';
import { useEnquiryIntent } from '@/components/providers/EnquiryIntent';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrev,
  CarouselProgress,
} from '@/components/ui/Carousel';
import { Reveal } from '@/components/ui/Reveal';

const { opportunities } = site;

export function Opportunities() {
  const { selectRole } = useEnquiryIntent();
  const total = opportunities.items.length;

  return (
    <section id={opportunities.id} aria-labelledby="opps-title" className="overflow-hidden py-24 md:py-32">
      <Carousel label="Opportunity sectors" className="container-wide">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <Reveal>
            <div className="flex items-center gap-4">
              <span aria-hidden className="h-px w-10 bg-gold" />
              <p className="eyebrow text-gold-dark">{opportunities.eyebrow}</p>
            </div>
            <h2 id="opps-title" className="mt-5 font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-tight">
              {opportunities.title}
            </h2>
          </Reveal>
          <div className="flex items-center gap-3">
            <CarouselPrev />
            <CarouselNext />
          </div>
        </div>

        <CarouselContent className="-ml-5 pt-12 md:pt-14">
          {opportunities.items.map((o, i) => (
            <CarouselItem
              key={o.title}
              aria-label={`${i + 1} of ${total}: ${o.title}`}
              className="basis-[82%] pl-5 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4"
            >
              <a
                href="#enquire"
                onClick={() => selectRole('investor')}
                aria-label={`${opportunities.cta} in ${o.title}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-navy"
              >
                <Image
                  src={o.image.src}
                  alt={o.image.alt}
                  fill
                  sizes="(min-width: 1280px) 24vw, (min-width: 1024px) 32vw, (min-width: 640px) 48vw, 82vw"
                  className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-luxe)] group-hover:scale-[1.08]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/45 to-navy/0 transition-opacity duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-gold-dark/50 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <span className="absolute top-5 left-5 rounded-full bg-gold px-3 py-1 text-[0.625rem] font-semibold tracking-[0.16em] text-navy uppercase">
                  {o.tag}
                </span>

                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-ivory">
                  <div>
                    <h3 className="font-serif text-[1.75rem] leading-tight">{o.title}</h3>
                    <p className="mt-2 max-h-0 overflow-hidden text-sm leading-relaxed text-ivory/80 opacity-0 transition-all duration-500 group-hover:max-h-20 group-hover:opacity-100 group-focus-visible:max-h-20 group-focus-visible:opacity-100 max-lg:max-h-20 max-lg:opacity-100">
                      {o.text}
                    </p>
                  </div>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-ivory/40 transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-navy">
                    <ArrowUpRight aria-hidden strokeWidth={1.6} className="size-4" />
                  </span>
                </div>
              </a>
            </CarouselItem>
          ))}
        </CarouselContent>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
          <CarouselProgress className="max-w-md flex-1" />
          <p className="text-xs text-muted">{opportunities.note}</p>
        </div>
      </Carousel>
    </section>
  );
}

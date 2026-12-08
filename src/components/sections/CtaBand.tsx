import Image from 'next/image';
import { site } from '@/content/site';
import { IntentLink } from '@/components/ui/Pill';
import { Reveal } from '@/components/ui/Reveal';

export function CtaBand() {
  const { cta } = site;
  return (
    <section aria-labelledby="cta-title" className="py-24 md:py-32">
      <div className="container-wide">
        <Reveal y={40}>
          <div className="on-dark relative isolate overflow-hidden rounded-[2rem] border border-gold/25 bg-navy px-6 py-20 text-center text-ivory md:px-16 md:py-28">
            <Image
              src={cta.image.src}
              alt={cta.image.alt}
              fill
              sizes="(min-width: 1520px) 1400px, 100vw"
              className="-z-20 object-cover opacity-35 mix-blend-luminosity"
            />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-navy/70 via-navy/60 to-navy/90" />
            {/* Slow-moving gold aurora */}
            <div
              aria-hidden
              className="absolute -inset-1/2 -z-10 animate-[sheen_14s_ease-in-out_infinite] bg-[radial-gradient(circle_at_30%_40%,rgba(205,169,104,0.28),transparent_35%),radial-gradient(circle_at_70%_70%,rgba(205,169,104,0.18),transparent_30%)] bg-[length:200%_200%] motion-reduce:animate-none"
            />

            <div className="mx-auto flex items-center justify-center gap-4">
              <span aria-hidden className="h-px w-10 bg-gold" />
              <p className="eyebrow text-gold">{cta.eyebrow}</p>
              <span aria-hidden className="h-px w-10 bg-gold" />
            </div>
            <h2 id="cta-title" className="mx-auto mt-6 max-w-4xl font-serif text-[clamp(2.5rem,5.5vw,5rem)] leading-[1.05]">
              {cta.title}
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ivory/75">{cta.text}</p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <IntentLink intent="seeker" variant="gold">
                {cta.button.label}
              </IntentLink>
              <IntentLink intent="investor" variant="outline-light">
                I want to invest
              </IntentLink>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

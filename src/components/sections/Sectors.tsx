import Image from 'next/image';
import { site } from '@/content/site';
import { Reveal } from '@/components/ui/Reveal';

export function Sectors() {
  const { sectors } = site;
  return (
    <section aria-labelledby="sectors-title" className="on-dark bg-navy py-28 text-ivory md:py-36">
      <div className="container-wide">
        <Reveal>
          <p className="eyebrow text-gold">{sectors.eyebrow}</p>
          <h2 id="sectors-title" className="mt-5 font-serif text-[clamp(2.5rem,5vw,4.5rem)] leading-tight">
            {sectors.title}
          </h2>
        </Reveal>

        <ul className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 md:mt-16 lg:grid-cols-4">
          {sectors.items.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.08} className="group">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-navy-soft">
                <Image
                  src={s.image.src}
                  alt={s.image.alt}
                  fill
                  sizes="(min-width: 1024px) 23vw, (min-width: 640px) 45vw, 90vw"
                  className="object-cover transition-transform duration-[1200ms] ease-[var(--ease-luxe)] motion-safe:group-hover:scale-[1.06]"
                />
              </div>
              <div className="border-b border-ivory/15 pt-5 pb-5">
                <p className="eyebrow text-[0.625rem] text-gold">{s.tag}</p>
                <h3 className="mt-2.5 font-serif text-[1.75rem] leading-tight">{s.title}</h3>
              </div>
            </Reveal>
          ))}
        </ul>

        <p className="mt-12 text-xs text-ivory/60">{sectors.note}</p>
      </div>
    </section>
  );
}

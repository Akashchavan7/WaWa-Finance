import clsx from 'clsx';
import { site } from '@/content/site';
import { ArchImage } from '@/components/ui/ArchImage';
import { IntentLink } from '@/components/ui/Pill';
import { Reveal } from '@/components/ui/Reveal';

/** Two alternating image + text blocks: fund seekers, then investors. */
export function Features() {
  return (
    <div className="flex flex-col gap-28 pb-32 md:gap-40 md:pb-44">
      {site.features.map((f) => (
        <section key={f.id} id={f.id} aria-labelledby={`${f.id}-title`}>
          <div className="container-wide grid items-center gap-14 md:grid-cols-2 md:gap-20 lg:gap-32">
            <ArchImage
              src={f.image.src}
              alt={f.image.alt}
              position={f.image.position}
              blend={f.image.blend}
              parallax={45}
              sizes="(min-width: 768px) 40vw, 90vw"
              className={clsx(
                'mx-auto w-full max-w-[30rem]',
                f.imageSide === 'right' ? 'md:order-2 md:mr-0' : 'md:ml-0',
              )}
            />
            <div className={clsx(f.imageSide === 'right' && 'md:order-1')}>
              <Reveal>
                <p className="eyebrow text-gold-dark">{f.eyebrow}</p>
                <h2
                  id={`${f.id}-title`}
                  className="mt-6 font-serif text-[clamp(2.75rem,5.2vw,5rem)] leading-[1.02]"
                >
                  {f.title}
                  <br />
                  <em className="text-navy">{f.titleAccent}</em>
                </h2>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-7 max-w-md text-base leading-relaxed text-muted md:text-[1.0625rem]">{f.text}</p>
                <IntentLink intent={f.cta.role} className="mt-9">
                  {f.cta.label}
                </IntentLink>
              </Reveal>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}

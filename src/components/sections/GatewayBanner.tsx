'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useScroll } from 'framer-motion';
import { site } from '@/content/site';
import { useParallax } from '@/lib/motion';
import { Reveal } from '@/components/ui/Reveal';

/** Full-bleed Gateway of India with two parallax layers: the photo and the headline drift at different rates. */
export function GatewayBanner() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const imageY = useParallax(scrollYProgress, 90);
  const titleY = useParallax(scrollYProgress, -30);
  const { banner } = site;

  return (
    <section
      ref={ref}
      aria-labelledby="banner-title"
      className="relative flex h-[68svh] min-h-[26rem] items-center justify-center overflow-hidden bg-navy md:h-[80svh]"
    >
      <motion.div className="absolute inset-x-0 -inset-y-[14%]" style={{ y: imageY }}>
        <Image
          src={banner.image.src}
          alt={banner.image.alt}
          fill
          sizes="100vw"
          className="object-cover object-[center_35%]"
        />
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-navy/45 via-navy/35 to-navy/60" />

      <motion.div style={{ y: titleY }} className="container-wide relative">
        <Reveal>
          <h2
            id="banner-title"
            className="text-center font-serif text-[clamp(2.6rem,6.5vw,6.5rem)] leading-[1.05] text-ivory italic drop-shadow-[0_2px_24px_rgba(11,17,30,0.45)]"
          >
            {banner.title}
          </h2>
        </Reveal>
      </motion.div>
    </section>
  );
}

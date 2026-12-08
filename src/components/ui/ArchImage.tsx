'use client';

import { useRef } from 'react';
import Image from 'next/image';
import clsx from 'clsx';
import { motion, useScroll } from 'framer-motion';
import { EASE_LUXE, useParallax } from '@/lib/motion';

type ArchImageProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  position?: string;
  /** Max parallax shift of the photo inside the arch, in px. */
  parallax?: number;
  className?: string;
  /** Delay for the first-load entrance (hero only). */
  entranceDelay?: number;
  entrance?: 'load' | 'view';
  /** Multiply-blend a photo shot on white so it sits on the arch's sand tone. */
  blend?: boolean;
};

/** A tall arch-topped photo with a thin gold outline set slightly off the frame. */
export function ArchImage({
  src,
  alt,
  sizes,
  priority,
  position = 'center',
  parallax = 50,
  className,
  entranceDelay = 0,
  entrance = 'view',
  blend = false,
}: ArchImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useParallax(scrollYProgress, parallax);

  const show = { opacity: 1, scale: 1 };
  const motionProps =
    entrance === 'load'
      ? { animate: show }
      : { whileInView: show, viewport: { once: true, amount: 0.2 } };

  return (
    <motion.div
      ref={ref}
      className={clsx('relative', className)}
      initial={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 1.3, ease: EASE_LUXE, delay: entranceDelay }}
      {...motionProps}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-3 rounded-t-[999px] border border-gold/60 md:-inset-4"
      />
      <div className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] bg-sand">
        <motion.div
          className={clsx('absolute inset-x-0 -inset-y-[12%]', blend && 'mix-blend-multiply')}
          style={{ y }}
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover"
            style={{ objectPosition: position }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

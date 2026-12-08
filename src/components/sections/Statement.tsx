'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { site } from '@/content/site';

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <>
      <motion.span style={{ opacity }}>{word}</motion.span>{' '}
    </>
  );
}

/** The statement brightens word by word as it scrolls through the viewport. */
export function Statement() {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });
  const words = site.statement.split(' ');

  return (
    <section aria-label="Our approach" className="py-32 md:py-44">
      <div className="container-wide">
        <p
          ref={ref}
          className="mx-auto max-w-[68rem] text-center font-serif text-[clamp(2rem,4.4vw,4rem)] leading-[1.22] text-navy"
        >
          {reduce
            ? site.statement
            : words.map((word, i) => (
                <Word
                  key={`${word}-${i}`}
                  word={word}
                  progress={scrollYProgress}
                  range={[i / words.length, (i + 1) / words.length]}
                />
              ))}
        </p>
      </div>
    </section>
  );
}

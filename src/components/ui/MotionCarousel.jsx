import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * MotionCarousel — horizontal spring-track carousel with arrow buttons and dot pagination.
 * Adapted from ibelick/motion-primitives (MIT).
 */
export default function MotionCarousel({ slides = [], className = '' }) {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);
  const max = Math.max(0, slides.length - 1);

  const prev = () => setIndex((i) => Math.max(0, i - 1));
  const next = () => setIndex((i) => Math.min(max, i + 1));

  return (
    <div className={`w-full max-w-[340px] ${className}`}>
      <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
        <motion.div
          className="flex"
          animate={{ x: `-${index * 100}%` }}
          transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 300, damping: 32 }}
        >
          {slides.map((slide) => (
            <div key={slide.id} className="w-full shrink-0 p-6">
              <p className="text-[12px] font-semibold text-[var(--component-accent)]">{slide.kicker}</p>
              <h3 className="mt-1.5 text-[18px] font-semibold text-[var(--text-primary)]">{slide.title}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-[var(--text-secondary)]">{slide.body}</p>
            </div>
          ))}
        </motion.div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              aria-label={`Slide ${i + 1}`}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)] ${
                i === index ? 'w-5 bg-[var(--component-accent)]' : 'w-2 bg-[var(--border-strong)]'
              }`}
            />
          ))}
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Previous slide"
            disabled={index === 0}
            onClick={prev}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Next slide"
            disabled={index === max}
            onClick={next}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] disabled:opacity-35 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}

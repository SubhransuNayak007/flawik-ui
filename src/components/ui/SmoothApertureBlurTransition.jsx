import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SLIDES = [
  { tag: '01', title: 'Refract', desc: 'Edges bend real background pixels cleanly.' },
  { tag: '02', title: 'Focus', desc: 'Incoming cards resolve sharply from soft aperture blur.' },
  { tag: '03', title: 'Settle', desc: 'Damped spring physics land without jitter.' },
];

/**
 * SmoothApertureBlurTransition — interactive slide deck swapping cards
 * through a crisp aperture blur-and-scale focus reveal.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothApertureBlurTransition({ className = '' }) {
  const [idx, setIdx] = useState(0);
  const slide = SLIDES[idx];

  return (
    <div className={`w-full max-w-[330px] space-y-3 ${className}`}>
      <div className="relative min-h-[124px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.tag}
            initial={{ opacity: 0, scale: 0.94, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[11px] font-semibold tabular-nums text-[var(--component-accent,#007aff)]">{slide.tag}</p>
            <h3 className="mt-1 text-[20px] font-semibold tracking-[-0.03em] text-[var(--text-primary)]">{slide.title}</h3>
            <p className="mt-1 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">{slide.desc}</p>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="flex justify-center gap-1.5">
        {SLIDES.map((s, i) => (
          <button
            key={s.tag}
            type="button"
            aria-pressed={idx === i}
            onClick={() => setIdx(i)}
            className={`cursor-pointer rounded-full px-3.5 py-1 text-[11.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
              idx === i ? 'bg-[var(--component-accent-fill,#0071eb)] text-white' : 'bg-[var(--sunken)] text-[var(--text-secondary)]'
            }`}
          >
            {s.title}
          </button>
        ))}
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * GlassCarousel — 3D perspective liquid glass card carousel with click,
 * arrow buttons, keyboard navigation, and dot indicators.
 * Adapted from enabled404/prism-liquid-glass & bilalgursen/liquid-glass (MIT).
 */
export default function GlassCarousel({ slides = [], className = '' }) {
  const [index, setIndex] = useState(1);
  const reduceMotion = useReducedMotion();
  const count = slides.length;
  if (!count) return null;

  const go = (delta) => setIndex((prev) => (prev + delta + count) % count);

  return (
    <div
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(-1);
        if (e.key === 'ArrowRight') go(1);
      }}
      className={`flex w-full max-w-[560px] flex-col items-center gap-5 outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--component-accent,#007aff)] rounded-3xl ${className}`}
    >
      <div className="relative flex h-[220px] w-full items-center justify-center" style={{ perspective: 900 }}>
        {slides.map((slide, idx) => {
          let offset = idx - index;
          if (offset > count / 2) offset -= count;
          if (offset < -count / 2) offset += count;
          const abs = Math.abs(offset);
          const visible = abs <= 2;

          return (
            <motion.button
              key={slide.title}
              type="button"
              onClick={() => setIndex(idx)}
              animate={{
                x: offset * 126,
                scale: abs === 0 ? 1 : abs === 1 ? 0.84 : 0.68,
                rotateY: offset * -22,
                opacity: visible ? (abs === 0 ? 1 : abs === 1 ? 0.72 : 0.35) : 0,
                zIndex: 10 - abs,
              }}
              transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 320, damping: 28 }}
              className={`absolute flex h-[196px] w-[220px] cursor-pointer flex-col justify-between rounded-[26px] border p-5 text-left backdrop-blur-2xl ${
                abs === 0
                  ? 'border-[var(--border-strong)] bg-[var(--surface)]/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_22px_48px_-18px_rgba(0,0,0,0.48)]'
                  : 'border-[var(--border)] bg-[var(--surface)]/65 shadow-[0_14px_30px_-18px_rgba(0,0,0,0.3)]'
              }`}
            >
              <span className="text-[11.5px] font-semibold text-[var(--component-accent,#007aff)]">
                {slide.tag}
              </span>
              <div>
                <h3 className="text-[18px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
                  {slide.title}
                </h3>
                <p className="mt-1 text-[12.5px] leading-[1.45] text-[var(--text-secondary)]">
                  {slide.subtitle}
                </p>
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous slide"
          className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <div className="flex items-center gap-1.5">
          {slides.map((s, idx) => (
            <button
              key={s.title}
              type="button"
              aria-label={`Go to ${s.title}`}
              onClick={() => setIndex(idx)}
              className={`h-2 cursor-pointer rounded-full transition-[transform,background-color,opacity] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                idx === index
                  ? 'w-6 bg-[var(--component-accent,#007aff)]'
                  : 'w-2 bg-[var(--border-strong)]'
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next slide"
          className="grid h-9 w-9 cursor-pointer place-items-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--elevated)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

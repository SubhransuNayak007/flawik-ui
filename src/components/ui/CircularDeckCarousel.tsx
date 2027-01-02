import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export interface DeckSlide {
  id: string;
  title: string;
  note: string;
  code: string;
}

export interface CircularDeckCarouselProps {
  slides?: DeckSlide[];
  className?: string;
}

const DEFAULT_SLIDES: DeckSlide[] = [
  { id: '01', title: 'Mochi', note: 'Sleeps inside keyboard boxes', code: 'CAT-01' },
  { id: '02', title: 'Nori', note: 'Guards the sunlit window sill', code: 'CAT-02' },
  { id: '03', title: 'Biscuit', note: 'Audits every button hover state', code: 'CAT-03' },
  { id: '04', title: 'Pepper', note: 'Chases fast pointer particles', code: 'CAT-04' },
  { id: '05', title: 'Yuzu', note: 'Tests dark mode at midnight', code: 'CAT-05' },
];

export default function CircularDeckCarousel({
  slides = DEFAULT_SLIDES,
  className = '',
}: CircularDeckCarouselProps) {
  const [index, setIndex] = useState(2);

  const step = (delta: number) => {
    setIndex((prev) => (prev + delta + slides.length) % slides.length);
  };

  return (
    <div className={`flex w-full max-w-2xl flex-col items-center gap-5 ${className}`}>
      <div className="relative flex h-56 w-full items-center justify-center overflow-hidden">
        {slides.map((slide, i) => {
          let offset = i - index;
          if (offset > slides.length / 2) offset -= slides.length;
          if (offset < -slides.length / 2) offset += slides.length;

          const visible = Math.abs(offset) <= 2;
          if (!visible) return null;

          const x = offset * 140;
          const y = Math.abs(offset) * 18;
          const rotate = offset * 7;
          const scale = 1 - Math.abs(offset) * 0.12;
          const zIndex = 10 - Math.abs(offset);
          const isActive = offset === 0;

          return (
            <motion.button
              key={slide.id}
              type="button"
              onClick={() => setIndex(i)}
              animate={{ x, y, rotate, scale, opacity: isActive ? 1 : 0.72 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              style={{ zIndex }}
              className={`absolute flex h-44 w-44 flex-col justify-between rounded-3xl border p-5 text-left shadow-lg outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
                isActive
                  ? 'border-[var(--component-accent,#007aff)] bg-[var(--accent)] text-[var(--accent-contrast)]'
                  : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)]'
              }`}
            >
              <span
                className="text-[11px] font-semibold opacity-70"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {slide.code}
              </span>
              <div>
                <h4 className="text-[20px] font-semibold tracking-[-0.02em]">{slide.title}</h4>
                <p className="mt-1 text-[12px] opacity-80">{slide.note}</p>
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Previous card"
          onClick={() => step(-1)}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] outline-none hover:bg-[var(--sunken)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-1.5" role="tablist" aria-label="Slide index">
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Select ${s.title}`}
              onClick={() => setIndex(i)}
              className={`h-2 rounded-full transition-transform outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
                i === index
                  ? 'w-6 bg-[var(--component-accent,#007aff)]'
                  : 'w-2 bg-[var(--border-strong)]'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          aria-label="Next card"
          onClick={() => step(1)}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] outline-none hover:bg-[var(--sunken)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

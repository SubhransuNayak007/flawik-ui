// Adapted from Lightswind UI (https://github.com/codingstella/Lightswind-UI-Library, MIT)
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from './lw/cn';

const DEFAULT_SLIDES = [
  { title: 'Miso on the sill', meta: 'Morning sun · 08:20' },
  { title: 'Biscuit in the crate', meta: 'Archive shelf · 11:05' },
  { title: 'Pepper watching rain', meta: 'East window · 16:40' },
  { title: 'Nori curled by books', meta: 'Reading nook · 20:10' },
];

export interface CarouselProps {
  slides?: Array<{ title: string; meta: string }>;
  className?: string;
}

export function Carousel({ slides = DEFAULT_SLIDES, className }: CarouselProps) {
  const [index, setIndex] = useState(0);
  const count = slides.length;
  const go = (delta: number) => setIndex((i) => (i + delta + count) % count);

  return (
    <div className={cn('relative w-full max-w-[420px] select-none', className)}>
      <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
        <div
          className="flex transition-transform duration-300 ease-out"
          style={{ transform: `translateX(-${index * 100}%)` }}
        >
          {slides.map((slide, i) => (
            <div key={i} className="flex h-[170px] w-full shrink-0 flex-col justify-between p-5">
              <span className="font-mono text-[11px] text-[var(--text-subtle)]">
                {String(i + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
              </span>
              <div>
                <p className="text-[18px] font-semibold text-[var(--text-primary)]">{slide.title}</p>
                <p className="mt-1 text-[13px] text-[var(--text-secondary)]">{slide.meta}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div className="flex gap-1.5">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={cn(
                'h-1.5 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)]',
                i === index ? 'w-6 bg-[var(--component-accent-fill)]' : 'w-1.5 bg-[var(--border-strong)]'
              )}
            />
          ))}
        </div>
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous slide"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--sunken)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next slide"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:bg-[var(--sunken)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Carousel;

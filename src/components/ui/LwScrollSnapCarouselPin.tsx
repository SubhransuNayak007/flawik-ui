// Adapted from Lightswind UI (https://github.com/codingstella/Lightswind-UI-Library, MIT)
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const SLIDES = [
  { id: 1, title: 'Miso', meta: 'Slide 01 · East sill' },
  { id: 2, title: 'Biscuit', meta: 'Slide 02 · Archive' },
  { id: 3, title: 'Pepper', meta: 'Slide 03 · Rain pane' },
  { id: 4, title: 'Nori', meta: 'Slide 04 · Desk lamp' },
  { id: 5, title: 'Clover', meta: 'Slide 05 · Top shelf' },
];

export default function ScrollSnapCarouselPin() {
  const [active, setActive] = useState(2);

  return (
    <div className="flex w-full max-w-[440px] flex-col items-center gap-3">
      <div className="flex w-full snap-x snap-mandatory gap-3 overflow-x-auto pb-2" style={{ perspective: '700px' }}>
        {SLIDES.map((slide, i) => {
          const offset = i - active;
          return (
            <motion.button
              key={slide.id}
              type="button"
              onClick={() => setActive(i)}
              animate={{
                rotateY: offset * -14,
                scale: i === active ? 1 : 0.92,
              }}
              transition={{ type: 'spring', stiffness: 280, damping: 26 }}
              className={`flex h-[136px] w-[150px] shrink-0 snap-center flex-col justify-between rounded-2xl border p-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] ${
                i === active
                  ? 'border-[var(--component-accent)] bg-[var(--surface)] shadow-md'
                  : 'border-[var(--border)] bg-[var(--sunken)]'
              }`}
            >
              <span className="font-mono text-[10px] text-[var(--text-subtle)]">0{slide.id}</span>
              <div>
                <p className="text-[14px] font-semibold text-[var(--text-primary)]">{slide.title}</p>
                <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">{slide.meta}</p>
              </div>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

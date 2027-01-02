import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const ITEMS = [
  { id: '1', label: 'Tokens', detail: 'Pure grey ramp' },
  { id: '2', label: 'Motion', detail: 'Spring settle' },
  { id: '3', label: 'Cats', detail: 'Zero filler' },
  { id: '4', label: 'Focus', detail: 'Instant rings' },
];

export default function DepthFocusCarousel() {
  const [index, setIndex] = useState(1);

  const shift = (delta: number) => {
    setIndex((prev) => (prev + delta + ITEMS.length) % ITEMS.length);
  };

  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-4">
      <div className="relative flex h-44 w-full items-center justify-center overflow-hidden">
        {ITEMS.map((item, i) => {
          let offset = i - index;
          if (offset > ITEMS.length / 2) offset -= ITEMS.length;
          if (offset < -ITEMS.length / 2) offset += ITEMS.length;
          const active = offset === 0;
          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setIndex(i)}
              animate={{
                x: offset * 124,
                scale: active ? 1 : 0.78,
                opacity: Math.abs(offset) > 1 ? 0 : active ? 1 : 0.55,
              }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
              style={{
                zIndex: 10 - Math.abs(offset),
                filter: active ? 'blur(0px)' : 'blur(2px)',
              }}
              className={`absolute flex h-36 w-44 flex-col justify-between rounded-3xl border p-5 text-left shadow-lg outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
                active
                  ? 'border-[var(--component-accent,#007aff)] bg-[var(--surface)] text-[var(--text-primary)]'
                  : 'border-[var(--border)] bg-[var(--sunken)] text-[var(--text-secondary)]'
              }`}
            >
              <span className="text-[11px] font-semibold text-[var(--component-accent,#007aff)]">
                0{i + 1}
              </span>
              <div>
                <h4 className="text-[18px] font-semibold tracking-[-0.02em]">{item.label}</h4>
                <p className="text-[12px] text-[var(--text-secondary)]">{item.detail}</p>
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Previous slide"
          onClick={() => shift(-1)}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] outline-none hover:bg-[var(--sunken)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          aria-label="Next slide"
          onClick={() => shift(1)}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] outline-none hover:bg-[var(--sunken)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

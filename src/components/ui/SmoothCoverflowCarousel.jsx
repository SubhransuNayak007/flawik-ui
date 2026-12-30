import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const COVERS = [
  { id: 'c1', code: '01', title: 'East Sill', note: 'Morning light' },
  { id: 'c2', code: '02', title: 'Paper Box', note: 'Afternoon nap' },
  { id: 'c3', code: '03', title: 'Oak Shelf', note: 'High vantage' },
  { id: 'c4', code: '04', title: 'Warm Rug', note: 'Evening purr' },
  { id: 'c5', code: '05', title: 'Sofa Edge', note: 'Midnight loaf' },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * SmoothCoverflowCarousel — perspective tilted card carousel with center
 * focus promotion, clickable side cards, and prev/next controls.
 * Inspired by educlopez/smoothui (MIT).
 */
export default function SmoothCoverflowCarousel({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(2);

  return (
    <div className={`flex w-full max-w-[480px] flex-col items-center gap-4 ${className}`}>
      <div className="relative flex h-[176px] w-full items-center justify-center overflow-hidden" style={{ perspective: '900px' }}>
        {COVERS.map((item, i) => {
          const offset = i - active;
          const isCenter = offset === 0;
          const abs = Math.abs(offset);
          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setActive(i)}
              animate={{
                x: offset * 76,
                rotateY: reduceMotion ? 0 : offset * -32,
                scale: isCenter ? 1.06 : Math.max(0.76, 1 - abs * 0.14),
                opacity: abs > 2 ? 0 : isCenter ? 1 : 0.72,
              }}
              transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 280, damping: 28 }}
              style={{ zIndex: 20 - abs }}
              className={`absolute flex h-[138px] w-[124px] flex-col justify-between rounded-2xl border p-3.5 text-left shadow-xl ${
                isCenter
                  ? 'border-[var(--component-accent)] bg-[var(--component-accent-fill)] text-white'
                  : 'border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)]'
              } ${FOCUS}`}
            >
              <span className={`font-mono text-[10px] font-semibold ${isCenter ? 'text-white/80' : 'text-[var(--text-subtle)]'}`}>
                {item.code}
              </span>
              <div>
                <p className="text-[14px] font-semibold leading-tight">{item.title}</p>
                <p className={`mt-0.5 text-[11px] ${isCenter ? 'text-white/85' : 'text-[var(--text-secondary)]'}`}>{item.note}</p>
              </div>
            </motion.button>
          );
        })}
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={active === 0}
          onClick={() => setActive((a) => Math.max(0, a - 1))}
          aria-label="Previous cover"
          className={`flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] disabled:opacity-40 ${FOCUS}`}
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="font-mono text-[11px] tabular-nums text-[var(--text-secondary)]">
          {COVERS[active].title}
        </span>
        <button
          type="button"
          disabled={active >= COVERS.length - 1}
          onClick={() => setActive((a) => Math.min(COVERS.length - 1, a + 1))}
          aria-label="Next cover"
          className={`flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] disabled:opacity-40 ${FOCUS}`}
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

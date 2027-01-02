import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const DEFAULT_CARDS = [
  { id: 1, title: 'Miso', sub: 'Sunny Shelf' },
  { id: 2, title: 'Biscuit', sub: 'Warm Laptop' },
  { id: 3, title: 'Nori', sub: 'Cardboard Box' },
  { id: 4, title: 'Tuna', sub: 'Window Sill' },
  { id: 5, title: 'Pebble', sub: 'Reading Rug' },
];

export default function RbCircularGallery({ items = DEFAULT_CARDS, className = '' }) {
  const reduced = useReducedMotion();
  const [angle, setAngle] = useState(0);
  const step = 360 / items.length;

  return (
    <div className={`flex w-full max-w-[480px] flex-col items-center gap-4 ${className}`}>
      <div
        className="relative flex h-[200px] w-full items-center justify-center overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--sunken)]"
        style={{ perspective: 800 }}
      >
        <motion.div
          animate={{ rotateY: reduced ? 0 : angle }}
          transition={{ type: 'spring', stiffness: 180, damping: 24 }}
          className="relative flex items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {items.map((item, i) => (
            <div
              key={item.id}
              className="absolute flex h-[128px] w-[104px] flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3 shadow-[var(--shadow-sm)]"
              style={{
                transform: `rotateY(${i * step}deg) translateZ(145px)`,
              }}
            >
              <span className="text-[11px] font-semibold text-[var(--component-accent,#007aff)]">
                0{item.id}
              </span>
              <div>
                <p className="text-[14px] font-semibold text-[var(--text-primary)]">{item.title}</p>
                <p className="text-[11px] text-[var(--text-secondary)]">{item.sub}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setAngle((a) => a + step)}
          className="cursor-pointer rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          Rotate Left
        </button>
        <button
          type="button"
          onClick={() => setAngle((a) => a - step)}
          className="cursor-pointer rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
        >
          Rotate Right
        </button>
      </div>
    </div>
  );
}

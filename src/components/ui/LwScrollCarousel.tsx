// Adapted from Lightswind UI (https://github.com/codingstella/Lightswind-UI-Library, MIT)
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ITEMS = ['Index', 'Tokens', 'Motion', 'Glass', 'Charts', 'Icons'];

export function ScrollCarousel() {
  const [offset, setOffset] = useState(0);

  return (
    <div className="w-full max-w-[420px] space-y-3">
      <div className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
        <motion.div
          animate={{ x: -offset * 116 }}
          transition={{ type: 'spring', stiffness: 260, damping: 28 }}
          className="flex gap-3"
        >
          {ITEMS.map((item, idx) => (
            <div
              key={item}
              className="flex h-[96px] w-[104px] shrink-0 flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-3"
            >
              <span className="font-mono text-[10px] text-[var(--text-subtle)]">0{idx + 1}</span>
              <span className="text-[13px] font-semibold text-[var(--text-primary)]">{item}</span>
            </div>
          ))}
        </motion.div>
      </div>
      <input
        type="range"
        min={0}
        max={3}
        step={0.1}
        value={offset}
        aria-label="Scroll carousel position"
        onChange={(e) => setOffset(Number(e.target.value))}
        className="w-full accent-[#007aff]"
      />
    </div>
  );
}

export default ScrollCarousel;

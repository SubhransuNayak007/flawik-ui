// Original Flawik implementation inspired by the public Lightswind UI specification (MIT).
import React, { useState } from 'react';
import { motion } from 'framer-motion';
const CARDS = ['Miso · North Sill', 'Biscuit · Archive', 'Pepper · Rain Pane', 'Nori · Desk Lamp', 'Clover · Top Shelf'];
export function ThreeDBendCarousel() {
  const [idx, setIdx] = useState(2);
  return (
    <div className="flex w-full max-w-[440px] flex-col items-center gap-4">
      <div className="relative flex h-[170px] w-full items-center justify-center overflow-hidden" style={{ perspective: '760px' }}>
        {CARDS.map((label, i) => {
          const offset = i - idx;
          return (
            <motion.button key={label} type="button" onClick={() => setIdx(i)}
              animate={{ x: offset * 76, z: -Math.abs(offset) * 90, rotateY: offset * -24, scale: 1 - Math.abs(offset) * 0.1, opacity: Math.abs(offset) > 2 ? 0 : 1 - Math.abs(offset) * 0.22 }}
              transition={{ type: 'spring', stiffness: 260, damping: 26 }}
              className={`absolute flex h-[138px] w-[140px] flex-col justify-between rounded-2xl border p-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] ${offset === 0 ? 'z-20 border-[var(--component-accent)] bg-[var(--surface)] shadow-xl' : 'z-10 border-[var(--border)] bg-[var(--sunken)]'}`}
              style={{ transformStyle: 'preserve-3d' }}>
              <span className="font-mono text-[10px] text-[var(--text-subtle)]">0{i + 1}</span>
              <span className="text-[13px] font-semibold text-[var(--text-primary)]">{label}</span>
            </motion.button>
          );
        })}
      </div>
      <div className="flex gap-1.5">{CARDS.map((_, i) => <button key={i} type="button" aria-label={`Select card ${i + 1}`} onClick={() => setIdx(i)} className={`h-1.5 rounded-full transition-colors ${i === idx ? 'w-6 bg-[var(--component-accent-fill)]' : 'w-1.5 bg-[var(--border-strong)]'}`} />)}</div>
    </div>
  );
}
export default ThreeDBendCarousel;
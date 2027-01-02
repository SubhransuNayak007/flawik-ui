// Original Flawik implementation crafted from the public Lightswind concept description (MIT).
import React, { useState } from 'react';
import { motion } from 'framer-motion';
const SLIDES = ['Miso · Sill', 'Biscuit · Shelf', 'Pepper · Glass', 'Nori · Desk', 'Clover · Box'];
export function LwCircularCarousel() {
  const [idx, setIdx] = useState(2);
  return (
    <div className="flex w-full max-w-[420px] flex-col items-center gap-3">
      <div className="relative flex h-[170px] w-full items-center justify-center overflow-hidden" style={{ perspective: '780px' }}>
        {SLIDES.map((label, i) => {
          const d = i - idx;
          return (
            <motion.button key={label} type="button" onClick={() => setIdx(i)}
              animate={{
                x: d * 57,
                y: Math.abs(d) * Math.abs(d) * 10,
                z: -Math.abs(d) * 80,
                rotateY: d * -10,
                rotateZ: 0,
                opacity: Math.abs(d) > 2 ? 0 : 1 - Math.abs(d) * 0.24,
              }}
              transition={{ type: 'spring', stiffness: 260, damping: 26 }}
              className={`absolute flex h-[126px] w-[132px] flex-col justify-between rounded-2xl border p-3.5 text-left ${d === 0 ? 'z-20 border-[var(--component-accent)] bg-[var(--surface)] shadow-xl' : 'z-10 border-[var(--border)] bg-[var(--sunken)]'}`}>
              <span className="font-mono text-[10px] text-[var(--text-subtle)]">0{i + 1}</span>
              <span className="text-[12px] font-semibold text-[var(--text-primary)]">{label}</span>
            </motion.button>
          );
        })}
      </div>
      <span className="text-[11px] text-[var(--text-subtle)]">Circular Carousel</span>
    </div>
  );
}
export default LwCircularCarousel;
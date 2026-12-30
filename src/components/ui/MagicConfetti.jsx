import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const DOTS = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  dx: Math.cos((i / 14) * Math.PI * 2) * (64 + (i % 3) * 18),
  dy: Math.sin((i / 14) * Math.PI * 2) * (48 + (i % 2) * 18),
  accent: i % 2 === 0,
}));

/**
 * MagicConfetti — monochrome & blue burst particles triggered cleanly on button click.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicConfetti() {
  const [burst, setBurst] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative flex items-center justify-center">
      {burst > 0 && !reduceMotion && DOTS.map((d) => (
        <motion.span
          key={`${burst}-${d.id}`}
          aria-hidden="true"
          initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
          animate={{ x: d.dx, y: d.dy, opacity: 0, scale: 0.4 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className={`pointer-events-none absolute h-2.5 w-2.5 rounded-full ${d.accent ? 'bg-[var(--component-accent)]' : 'bg-[var(--text-primary)]'}`}
        />
      ))}
      <button
        type="button"
        onClick={() => setBurst((n) => n + 1)}
        className="relative z-10 rounded-full bg-[var(--component-accent-fill)] px-5 py-2.5 text-[14px] font-semibold text-white shadow-sm active:scale-95"
      >
        Celebrate
      </button>
    </div>
  );
}

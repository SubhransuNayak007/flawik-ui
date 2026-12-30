import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Magnet } from 'lucide-react';

/**
 * KokonutAttractButton — button pulling orbit dots inward tightly while hovered.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAttractButton() {
  const [hover, setHover] = useState(false);
  const reduceMotion = useReducedMotion();
  const dots = [[-36, -18], [38, -14], [-34, 18], [36, 16]];

  return (
    <button
      type="button"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className="relative inline-flex items-center gap-2 rounded-full bg-[var(--component-accent-fill)] px-5 py-2.5 text-[14px] font-semibold text-white shadow-sm"
    >
      {dots.map(([dx, dy], i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          animate={reduceMotion ? undefined : { x: hover ? 0 : dx, y: hover ? 0 : dy, opacity: hover ? 0 : 0.7 }}
          transition={{ type: 'spring', stiffness: 280, damping: 20 }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--component-accent)]"
        />
      ))}
      <Magnet className="h-4 w-4" aria-hidden="true" />
      Attract
    </button>
  );
}

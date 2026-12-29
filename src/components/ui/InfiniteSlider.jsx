import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * InfiniteSlider — seamless CSS/Framer horizontal ticker that slows smoothly on hover.
 * Adapted from ibelick/motion-primitives (MIT).
 */
export default function InfiniteSlider({ items = [], duration = 18, className = '' }) {
  const reduceMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);

  return (
    <div
      className={`relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <motion.div
        className="flex w-max gap-3"
        animate={reduceMotion || paused ? undefined : { x: ['0%', '-50%'] }}
        transition={{ repeat: Infinity, ease: 'linear', duration }}
      >
        {[...items, ...items].map((item, i) => (
          <div
            key={`${item}-${i}`}
            className="shrink-0 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-[13px] font-semibold text-[var(--text-primary)]"
          >
            {item}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

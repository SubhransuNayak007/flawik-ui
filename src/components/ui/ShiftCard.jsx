import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * ShiftCard — hover/focus layered card shifting content smoothly upward to expose details.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function ShiftCard({ tag = 'Archive', title = 'Sunbeam Index', detail = 'Logged 14 warm sill windows across the week.', className = '' }) {
  const [active, setActive] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <div
      tabIndex={0}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
      className={`relative h-44 w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 outline-none focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] ${className}`}
    >
      <motion.div
        animate={{ y: active && !reduceMotion ? -20 : 0 }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        className="flex h-full flex-col justify-end"
      >
        <p className="text-[12px] font-semibold text-[var(--component-accent)]">{tag}</p>
        <h3 className="mt-1 text-[18px] font-semibold text-[var(--text-primary)]">{title}</h3>
      </motion.div>
      <motion.p
        animate={{ opacity: active ? 1 : 0, y: active ? 0 : 12 }}
        transition={{ duration: 0.2 }}
        className="pointer-events-none absolute inset-x-5 bottom-4 text-[12px] text-[var(--text-secondary)]"
      >
        {detail}
      </motion.p>
    </div>
  );
}

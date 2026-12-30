import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * SmoothStatusSwitch — compact spring toggle switch with live availability caption.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothStatusSwitch() {
  const [on, setOn] = useState(true);
  const reduceMotion = useReducedMotion();

  return (
    <div className="inline-flex items-center gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3 shadow-sm">
      <button
        type="button"
        role="switch"
        aria-checked={on}
        onClick={() => setOn((v) => !v)}
        className={`relative flex h-7 w-12 items-center rounded-full p-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)] ${
          on ? 'bg-[var(--component-accent-fill)]' : 'bg-[var(--border-strong)]'
        }`}
      >
        <motion.span
          animate={{ x: on ? 20 : 0 }}
          transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 460, damping: 32 }}
          className="h-5 w-5 rounded-full bg-white shadow-sm"
        />
      </button>
      <span className="text-[13px] font-semibold text-[var(--text-primary)]">{on ? 'Patrol active' : 'Nap mode'}</span>
    </div>
  );
}

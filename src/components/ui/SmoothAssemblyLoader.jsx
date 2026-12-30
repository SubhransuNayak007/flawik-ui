import React, { useState } from 'react';
import { motion } from 'framer-motion';

const CELLS = Array.from({ length: 9 }, (_, i) => i);

/**
 * SmoothAssemblyLoader — 3×3 modular tile loader assembling sequentially
 * with pause/play control in pure neutral and blue tokens.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothAssemblyLoader({ className = '' }) {
  const [running, setRunning] = useState(true);

  return (
    <div className={`flex flex-col items-center gap-4 ${className}`}>
      <div className="grid grid-cols-3 gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4" role="status" aria-label="Assembling tiles">
        {CELLS.map((i) => (
          <motion.span
            key={i}
            animate={
              running
                ? { scale: [0.55, 1, 0.55], opacity: [0.35, 1, 0.35] }
                : { scale: 1, opacity: i === 4 ? 1 : 0.65 }
            }
            transition={
              running
                ? { duration: 1.4, repeat: Infinity, delay: (i % 3) * 0.12 + Math.floor(i / 3) * 0.12, ease: 'easeInOut' }
                : { duration: 0.2 }
            }
            className={`h-5 w-5 rounded-md ${i === 4 ? 'bg-[var(--component-accent-fill,#0071eb)]' : 'bg-[var(--text-primary)]'}`}
          />
        ))}
      </div>
      <button
        type="button"
        onClick={() => setRunning((v) => !v)}
        className="cursor-pointer rounded-full bg-[var(--sunken)] px-3.5 py-1 text-[11.5px] font-semibold text-[var(--text-primary)] hover:bg-[var(--border)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
      >
        {running ? 'Pause' : 'Resume'}
      </button>
    </div>
  );
}

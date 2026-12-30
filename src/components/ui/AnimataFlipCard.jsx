import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--surface)]';

/**
 * AnimataFlipCard — crisp 3D rotateY click-to-flip specimen card with
 * distinct front and back surfaces.
 * Inspired by codse/animata (MIT).
 */
export default function AnimataFlipCard({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [flipped, setFlipped] = useState(false);

  return (
    <div className={`w-full max-w-[280px] ${className}`} style={{ perspective: '900px' }}>
      <motion.button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-pressed={flipped}
        animate={{ rotateY: reduceMotion ? 0 : flipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
        style={{ transformStyle: 'preserve-3d' }}
        className={`relative h-[180px] w-full rounded-3xl text-left ${FOCUS}`}
      >
        <div
          className="absolute inset-0 flex flex-col justify-between rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] p-5 shadow-xl"
          style={{ backfaceVisibility: 'hidden' }}
        >
          <span className="font-mono text-[10px] font-semibold text-[var(--component-accent)]">Front</span>
          <div>
            <p className="text-[18px] font-semibold text-[var(--text-primary)]">Miso</p>
            <p className="mt-1 text-[12px] text-[var(--text-secondary)]">Click to inspect the back notes.</p>
          </div>
        </div>
        <div
          className="absolute inset-0 flex flex-col justify-between rounded-3xl border border-[var(--component-accent)] bg-[var(--component-accent-fill)] p-5 text-white shadow-xl"
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
        >
          <span className="font-mono text-[10px] font-semibold text-white/80">Back</span>
          <div>
            <p className="text-[15px] font-semibold">East sill, 08:15 to 12:00</p>
            <p className="mt-1 text-[12px] text-white/85">Prefers folded cotton throw over wicker cushions.</p>
          </div>
        </div>
      </motion.button>
    </div>
  );
}

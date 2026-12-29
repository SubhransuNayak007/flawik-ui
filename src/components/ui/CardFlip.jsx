import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * CardFlip — interactive 3D flipping card with front and back faces.
 * Adapted from kokonut-labs/kokonutui & codse/animata (MIT).
 */
export default function CardFlip({ front, back, className = '' }) {
  const [flipped, setFlipped] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <div className={`w-full max-w-[300px] h-[200px] ${className}`} style={{ perspective: 1000 }}>
      <motion.button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-pressed={flipped}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 280, damping: 24 }}
        style={{ transformStyle: 'preserve-3d' }}
        className="relative h-full w-full cursor-pointer rounded-[26px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--component-accent,#007aff)]"
      >
        <div
          style={{ backfaceVisibility: 'hidden' }}
          className="absolute inset-0 flex flex-col justify-between rounded-[26px] border border-[var(--border-strong)] bg-[var(--surface)] p-6 text-left shadow-[0_14px_34px_-18px_rgba(0,0,0,0.35)]"
        >
          {front}
        </div>
        <div
          style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
          className="absolute inset-0 flex flex-col justify-between rounded-[26px] border border-[var(--component-accent,#007aff)] bg-[var(--component-accent-fill,#0071eb)] p-6 text-left text-white shadow-[0_14px_34px_-18px_rgba(0,0,0,0.35)]"
        >
          {back}
        </div>
      </motion.button>
    </div>
  );
}

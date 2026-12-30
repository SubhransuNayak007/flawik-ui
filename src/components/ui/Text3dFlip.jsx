import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * Text3dFlip — hoverable 3D rotating cylinder headline swapping between front and back labels.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function Text3dFlip({ front = 'Sleep', back = 'Sprint', className = '' }) {
  const [flipped, setFlipped] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <button
      type="button"
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      onClick={() => setFlipped((f) => !f)}
      style={{ perspective: '600px' }}
      className={`relative inline-flex h-[1.25em] min-w-[4.5em] items-center justify-center font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--component-accent)] ${className}`}
    >
      <motion.span
        animate={{ rotateX: flipped ? 90 : 0, opacity: flipped ? 0 : 1 }}
        transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 320, damping: 24 }}
        className="absolute inline-block origin-bottom text-[var(--text-primary)]"
      >
        {front}
      </motion.span>
      <motion.span
        animate={{ rotateX: flipped ? 0 : -90, opacity: flipped ? 1 : 0 }}
        transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 320, damping: 24 }}
        className="absolute inline-block origin-top text-[var(--component-accent)]"
      >
        {back}
      </motion.span>
    </button>
  );
}

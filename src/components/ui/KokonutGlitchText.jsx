import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * KokonutGlitchText — restrained monochrome chromatic-split offset text pulse.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutGlitchText({ text = 'SIGNAL', className = '' }) {
  const reduceMotion = useReducedMotion();
  return (
    <span className={`relative inline-block font-mono font-semibold ${className}`}>
      <motion.span
        aria-hidden="true"
        animate={reduceMotion ? undefined : { x: [0, -2, 2, 0], opacity: [0.4, 0.75, 0.35, 0.4] }}
        transition={{ repeat: Infinity, duration: 2.2, repeatDelay: 1.4 }}
        className="pointer-events-none absolute inset-0 text-[var(--component-accent)]"
      >
        {text}
      </motion.span>
      <span className="relative z-10 text-[var(--text-primary)]">{text}</span>
    </span>
  );
}

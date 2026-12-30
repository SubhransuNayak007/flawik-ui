import React from 'react';
import { motion } from 'framer-motion';
import './BorderBeamButton.css';

/**
 * Monochrome button ringed by a crisp continuously orbiting blue accent beam.
 */
export default function BorderBeamButton({ children = 'Explore Flawik', onClick, className = '' }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -1 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 420, damping: 28 }}
      className={`fw-bb-wrap relative inline-flex cursor-pointer overflow-hidden rounded-full p-[1.5px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${className}`}
    >
      <span aria-hidden="true" className="fw-bb-ring pointer-events-none absolute -inset-[120%]" />
      <span className="relative z-10 inline-flex items-center gap-2 rounded-full bg-[var(--surface)] px-6 py-2.5 text-[14px] font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
        {children}
      </span>
    </motion.button>
  );
}

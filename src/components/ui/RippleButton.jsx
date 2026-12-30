import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

/**
 * RippleButton — press button spawning an expanding click ripple from pointer coordinates.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function RippleButton({ children, onClick, className = '' }) {
  const reduceMotion = useReducedMotion();
  const [ripples, setRipples] = useState([]);

  const handleClick = (e) => {
    if (!reduceMotion) {
      const rect = e.currentTarget.getBoundingClientRect();
      const id = Date.now() + Math.random();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setRipples((prev) => [...prev, { id, x, y }]);
      window.setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 550);
    }
    onClick?.(e);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`relative overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-[14px] font-semibold text-[var(--text-primary)] shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)] ${className}`}
    >
      <span className="relative z-10">{children}</span>
      <AnimatePresence>
        {ripples.map((r) => (
          <motion.span
            key={r.id}
            aria-hidden="true"
            initial={{ scale: 0, opacity: 0.45 }}
            animate={{ scale: 3.4, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.52, ease: 'easeOut' }}
            style={{ left: r.x, top: r.y }}
            className="pointer-events-none absolute h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--component-accent)]"
          />
        ))}
      </AnimatePresence>
    </button>
  );
}

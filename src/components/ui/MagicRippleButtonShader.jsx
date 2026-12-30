import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * MagicRippleButtonShader — tactile button radiating concentric
 * monochrome-and-blue shockwave rings from the exact press coordinate.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicRippleButtonShader({ className = '' }) {
  const [ripples, setRipples] = useState([]);
  const [clicks, setClicks] = useState(0);

  const onPress = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const id = Date.now() + Math.random();
    const x = e.clientX ? e.clientX - r.left : r.width / 2;
    const y = e.clientY ? e.clientY - r.top : r.height / 2;
    setClicks((n) => n + 1);
    setRipples((prev) => [...prev.slice(-3), { id, x, y }]);
    setTimeout(() => setRipples((prev) => prev.filter((item) => item.id !== id)), 750);
  };

  return (
    <button
      type="button"
      onClick={onPress}
      className={`relative h-12 min-w-[190px] cursor-pointer overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-7 text-[13.5px] font-semibold text-[var(--text-primary)] shadow-[0_10px_24px_-16px_rgba(0,0,0,0.3)] transition-transform active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${className}`}
    >
      <AnimatePresence>
        {ripples.map((rp) => (
          <React.Fragment key={rp.id}>
            <motion.span
              aria-hidden="true"
              initial={{ scale: 0, opacity: 0.45 }}
              animate={{ scale: 5.5, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--component-accent,#007aff)]"
              style={{ left: rp.x, top: rp.y }}
            />
            <motion.span
              aria-hidden="true"
              initial={{ scale: 0, opacity: 0.6 }}
              animate={{ scale: 4.2, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[var(--component-accent,#007aff)]"
              style={{ left: rp.x, top: rp.y }}
            />
          </React.Fragment>
        ))}
      </AnimatePresence>
      <span className="relative z-10 tabular-nums">Ripple press ({clicks})</span>
    </button>
  );
}

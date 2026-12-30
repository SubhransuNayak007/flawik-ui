import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';

/**
 * MagicCoolMode — tactile burst button spawning pure monochrome and blue
 * radial particles on every press.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicCoolMode({ className = '' }) {
  const [bursts, setBursts] = useState([]);
  const [count, setCount] = useState(0);

  const fire = () => {
    const id = Date.now() + Math.random();
    const parts = Array.from({ length: 12 }, (_, i) => {
      const angle = (i / 12) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
      const dist = 48 + Math.random() * 44;
      return {
        k: i,
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist - 14,
        size: 5 + Math.random() * 5,
        blue: i % 3 === 0,
      };
    });
    setCount((n) => n + 1);
    setBursts((prev) => [...prev.slice(-3), { id, parts }]);
    setTimeout(() => setBursts((prev) => prev.filter((b) => b.id !== id)), 750);
  };

  return (
    <div className={`relative flex h-44 w-full max-w-[320px] items-center justify-center ${className}`}>
      <AnimatePresence>
        {bursts.map((burst) =>
          burst.parts.map((p) => (
            <motion.span
              key={`${burst.id}-${p.k}`}
              aria-hidden="true"
              initial={{ opacity: 1, x: 0, y: 0, scale: 0.6 }}
              animate={{ opacity: 0, x: p.x, y: p.y, scale: 1.1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute rounded-full"
              style={{
                width: p.size,
                height: p.size,
                background: p.blue ? 'var(--component-accent,#007aff)' : 'var(--text-primary)',
              }}
            />
          )),
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        whileTap={{ scale: 0.94 }}
        onClick={fire}
        className="relative z-10 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--component-accent-fill,#0071eb)] px-5 py-2.5 text-[13px] font-semibold text-white shadow-[0_10px_24px_-12px_rgba(0,0,0,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]"
      >
        <Sparkles className="h-4 w-4" aria-hidden="true" />
        Burst ({count})
      </motion.button>
    </div>
  );
}

import React, { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * AtomicStickerPeel — tactile peelable library badge whose corner lifts,
 * folds back, and casts depth shadow on hover or press toggle.
 * Adapted from michellesijiama/atomicmotion-ui (MIT).
 */
export default function AtomicStickerPeel({ className = '' }) {
  const [peeled, setPeeled] = useState(false);

  return (
    <div className={`flex flex-col items-center gap-4 ${className}`}>
      <button
        type="button"
        aria-pressed={peeled}
        onMouseEnter={() => setPeeled(true)}
        onMouseLeave={() => setPeeled(false)}
        onClick={() => setPeeled((v) => !v)}
        className="relative h-36 w-36 cursor-pointer overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--sunken)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
      >
        <div className="flex h-full w-full items-end justify-end p-4">
          <span className="text-[11px] font-semibold text-[var(--text-secondary)]">MIT</span>
        </div>

        <motion.div
          animate={{
            clipPath: peeled
              ? 'polygon(0 0, 100% 0, 100% 42%, 44% 100%, 0 100%)'
              : 'polygon(0 0, 100% 0, 100% 100%, 0 100%, 0 100%)',
          }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl bg-[var(--component-accent-fill,#0071eb)] text-white"
        >
          <span className="text-[18px] font-semibold tracking-[-0.03em]">Flawik</span>
          <span className="mt-0.5 text-[11px] opacity-85">Peel corner</span>
        </motion.div>

        <motion.div
          aria-hidden="true"
          animate={{
            scale: peeled ? 1 : 0.01,
            opacity: peeled ? 1 : 0,
            x: peeled ? 0 : 28,
            y: peeled ? 0 : 28,
          }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          className="pointer-events-none absolute right-0 bottom-0 h-20 w-20 origin-bottom-right rounded-tl-2xl bg-[var(--surface)] shadow-[-8px_-8px_20px_-6px_rgba(0,0,0,0.45)]"
          style={{
            clipPath: 'polygon(0 100%, 100% 0, 100% 100%)',
          }}
        />
      </button>
      <p className="text-[11.5px] text-[var(--text-secondary)]">Hover or click to peel the sticker</p>
    </div>
  );
}

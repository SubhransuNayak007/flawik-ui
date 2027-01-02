import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';

export interface PixelCurtainCardProps {
  gridSize?: number;
  className?: string;
}

export default function PixelCurtainCard({
  gridSize = 8,
  className = '',
}: PixelCurtainCardProps) {
  const [revealed, setRevealed] = useState(false);

  const delays = useMemo(() => {
    const total = gridSize * gridSize;
    return Array.from({ length: total }, (_, i) => ((i * 37) % total) * 0.009);
  }, [gridSize]);

  return (
    <button
      type="button"
      onClick={() => setRevealed((v) => !v)}
      onMouseEnter={() => setRevealed(true)}
      onMouseLeave={() => setRevealed(false)}
      aria-pressed={revealed}
      className={`relative h-56 w-72 overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--surface)] text-left outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${className}`}
    >
      <div className="absolute inset-0 flex flex-col justify-between p-6">
        <span className="text-[12px] font-semibold text-[var(--text-subtle)]">Front face</span>
        <div>
          <h3 className="text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            Hover to reveal
          </h3>
          <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
            A staggered pixel shutter flips between two crisp states.
          </p>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid"
        style={{
          gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
          gridTemplateRows: `repeat(${gridSize}, 1fr)`,
        }}
      >
        {delays.map((delay, i) => (
          <motion.span
            key={i}
            initial={false}
            animate={{ opacity: revealed ? 1 : 0, scale: revealed ? 1.03 : 0.7 }}
            transition={{ duration: 0.14, delay }}
            className="bg-[var(--accent)]"
          />
        ))}
      </div>

      <motion.div
        initial={false}
        animate={{ opacity: revealed ? 1 : 0 }}
        transition={{ duration: 0.2, delay: revealed ? 0.28 : 0 }}
        className="pointer-events-none absolute inset-0 flex flex-col justify-between p-6 text-[var(--accent-contrast)]"
      >
        <span className="text-[12px] font-semibold text-[var(--component-accent,#4da3ff)]">
          Revealed
        </span>
        <div>
          <h3 className="text-[22px] font-semibold tracking-[-0.02em]">Biscuit approves</h3>
          <p className="mt-1 text-[13px] opacity-80">Click or move away to restore the front face.</p>
        </div>
      </motion.div>
    </button>
  );
}

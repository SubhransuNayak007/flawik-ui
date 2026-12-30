import React, { useState } from 'react';
import { motion } from 'framer-motion';

const TEXT = 'Flawik  Liquid Glass  Cat Library  Motion UI  ';

/**
 * MagicScrollVelocity — opposing dual marquee rows driven by an
 * interactive velocity slider and direction flip button.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function MagicScrollVelocity({ className = '' }) {
  const [speed, setSpeed] = useState(14);
  const [reverse, setReverse] = useState(false);

  return (
    <div className={`w-full max-w-[380px] space-y-4 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] py-5 ${className}`}>
      <div className="overflow-hidden whitespace-nowrap">
        <motion.div
          animate={{ x: reverse ? ['-50%', '0%'] : ['0%', '-50%'] }}
          transition={{ duration: Math.max(4, 24 - speed), repeat: Infinity, ease: 'linear' }}
          className="inline-block text-[22px] font-semibold tracking-[-0.03em] text-[var(--text-primary)]"
        >
          <span>{TEXT}{TEXT}</span>
        </motion.div>
      </div>

      <div className="overflow-hidden whitespace-nowrap">
        <motion.div
          animate={{ x: reverse ? ['0%', '-50%'] : ['-50%', '0%'] }}
          transition={{ duration: Math.max(4, 24 - speed), repeat: Infinity, ease: 'linear' }}
          className="inline-block text-[22px] font-semibold tracking-[-0.03em] text-[var(--component-accent,#007aff)]"
        >
          <span>{TEXT}{TEXT}</span>
        </motion.div>
      </div>

      <div className="flex items-center gap-3 px-5 pt-1">
        <label className="text-[11.5px] font-semibold text-[var(--text-secondary)]" htmlFor="magic-vel-range">
          Speed
        </label>
        <input
          id="magic-vel-range"
          type="range"
          min={2}
          max={19}
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
          className="flex-1 accent-[var(--component-accent,#007aff)]"
        />
        <button
          type="button"
          onClick={() => setReverse((v) => !v)}
          className="cursor-pointer rounded-full bg-[var(--sunken)] px-3 py-1 text-[11px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--border)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          Flip
        </button>
      </div>
    </div>
  );
}

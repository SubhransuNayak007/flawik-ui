import React, { useState } from 'react';
import { motion } from 'framer-motion';

const OPTS = ['Overview', 'Tokens', 'Optics'];

/**
 * CultHaloSegmented — halo-rimmed segmented control with shared spring
 * active thumb and accessible radiogroup semantics.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultHaloSegmented({ className = '' }) {
  const [val, setVal] = useState('Tokens');

  return (
    <div className={`flex flex-col items-center gap-3 ${className}`}>
      <div
        role="radiogroup"
        aria-label="View mode"
        className="inline-flex rounded-full border border-[var(--border)] bg-[var(--sunken)] p-1 shadow-[0_0_0_3px_color-mix(in_srgb,var(--component-accent,#007aff)_12%,transparent)]"
      >
        {OPTS.map((opt) => {
          const active = val === opt;
          return (
            <button
              key={opt}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setVal(opt)}
              className={`relative cursor-pointer rounded-full px-4 py-1.5 text-[12.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
                active ? 'text-[var(--text-primary)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="cult-halo-seg-thumb"
                  transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[var(--surface)] shadow-sm"
                />
              )}
              <span className="relative z-10">{opt}</span>
            </button>
          );
        })}
      </div>
      <p className="text-[12px] text-[var(--text-secondary)]">Showing {val.toLowerCase()} panel</p>
    </div>
  );
}

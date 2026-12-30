import React, { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * CultHaloProgress — halo-rimmed linear progress track with spring fill
 * and selectable milestone presets.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultHaloProgress({ className = '' }) {
  const [pct, setPct] = useState(64);

  return (
    <div className={`w-full max-w-[330px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 ${className}`}>
      <div className="flex items-baseline justify-between text-[12.5px] font-semibold">
        <span className="text-[var(--text-primary)]">Sync progress</span>
        <span className="tabular-nums text-[var(--component-accent,#007aff)]">{pct}%</span>
      </div>
      <div className="mt-2.5 h-3 overflow-hidden rounded-full bg-[var(--sunken)] p-0.5 shadow-[inset_0_1px_2px_rgba(0,0,0,0.12)]">
        <motion.div
          initial={false}
          animate={{ scaleX: pct / 100 }}
          transition={{ type: 'spring', stiffness: 240, damping: 26 }}
          className="h-full origin-left rounded-full bg-[var(--component-accent-fill,#0071eb)] shadow-[0_0_10px_color-mix(in_srgb,var(--component-accent,#007aff)_45%,transparent)]"
        />
      </div>
      <div className="mt-3.5 flex gap-1.5">
        {[20, 48, 64, 100].map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={pct === v}
            onClick={() => setPct(v)}
            className={`flex-1 cursor-pointer rounded-full py-1 text-[11px] font-semibold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
              pct === v ? 'bg-[var(--accent)] text-[var(--accent-contrast)]' : 'bg-[var(--sunken)] text-[var(--text-secondary)]'
            }`}
          >
            {v}%
          </button>
        ))}
      </div>
    </div>
  );
}

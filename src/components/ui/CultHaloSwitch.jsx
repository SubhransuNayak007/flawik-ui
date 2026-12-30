import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ROWS = [
  { id: 'motion', title: 'Spring physics', desc: 'Use damped transitions on controls.' },
  { id: 'contrast', title: 'Pure neutral chrome', desc: 'Keep site surfaces zero-saturation.' },
];

/**
 * CultHaloSwitch — tactile halo-glow toggle switch list with spring
 * thumb travel and instant keyboard focus rings.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultHaloSwitch({ className = '' }) {
  const [state, setState] = useState({ motion: true, contrast: false });

  return (
    <div className={`w-full max-w-[320px] divide-y divide-[var(--border)] rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 ${className}`}>
      {ROWS.map((row) => {
        const on = state[row.id];
        return (
          <div key={row.id} className="flex items-center justify-between gap-4 py-3.5">
            <div>
              <p className="text-[13px] font-semibold text-[var(--text-primary)]">{row.title}</p>
              <p className="text-[11.5px] text-[var(--text-secondary)]">{row.desc}</p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={on}
              aria-label={row.title}
              onClick={() => setState((prev) => ({ ...prev, [row.id]: !prev[row.id] }))}
              className={`relative h-6 w-11 shrink-0 cursor-pointer rounded-full p-0.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
                on
                  ? 'bg-[var(--component-accent-fill,#0071eb)] shadow-[0_0_12px_color-mix(in_srgb,var(--component-accent,#007aff)_45%,transparent)]'
                  : 'bg-[var(--sunken)]'
              }`}
            >
              <motion.span
                layout
                transition={{ type: 'spring', stiffness: 520, damping: 32 }}
                className={`block h-5 w-5 rounded-full bg-white shadow-sm ${on ? 'ml-auto' : ''}`}
              />
            </button>
          </div>
        );
      })}
    </div>
  );
}

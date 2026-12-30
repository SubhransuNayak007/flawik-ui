import React, { useId, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const OPTIONS = ['Daylight', 'Balanced', 'Studio', 'Cinema'];
const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * GlassLens — standalone travelling magnifying lens building block that
 * snaps across custom options with elevated specular glass rim and crisp readout.
 * Adapted from bilalgursen/liquid-glass (MIT).
 */
export default function GlassLens({ className = '' }) {
  const id = useId();
  const reduceMotion = useReducedMotion();
  const [selected, setSelected] = useState(1);

  return (
    <div className={`flex w-full max-w-[440px] flex-col items-center gap-4 ${className}`}>
      <div
        role="radiogroup"
        aria-label="Optical lens mode"
        className="relative inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--sunken)]/85 p-1.5 backdrop-blur-xl shadow-[inset_0_1px_3px_rgba(0,0,0,0.08)]"
      >
        {OPTIONS.map((opt, idx) => {
          const active = idx === selected;
          return (
            <button
              key={opt}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => setSelected(idx)}
              className={`relative z-10 cursor-pointer rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
                active ? 'text-[var(--component-accent,#007aff)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              } ${FOCUS}`}
            >
              {active && (
                <motion.span
                  layoutId={`glass-lens-pill-${id}`}
                  transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 400, damping: 28 }}
                  className="pointer-events-none absolute -inset-y-1 inset-x-0 rounded-full border border-[var(--component-accent,#007aff)]/45 bg-[var(--surface)]/92 backdrop-blur-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_10px_24px_-12px_rgba(0,0,0,0.45)]"
                />
              )}
              <span className={`relative z-10 inline-block transition-transform duration-200 ${active ? 'scale-105' : 'scale-100'}`}>
                {opt}
              </span>
            </button>
          );
        })}
      </div>

      <p className="font-mono text-[11px] text-[var(--text-secondary)]">
        Lens locked on <span className="font-semibold text-[var(--component-accent,#007aff)]">{OPTIONS[selected]}</span>
      </p>
    </div>
  );
}

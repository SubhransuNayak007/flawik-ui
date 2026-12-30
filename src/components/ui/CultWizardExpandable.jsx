import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const STAGES = [
  { title: 'Pick surface', desc: 'Choose Liquid, Frosted, or Hybrid material tokens.' },
  { title: 'Set accent', desc: 'Pair pure neutral greys with one blue interactive hue.' },
  { title: 'Ready to ship', desc: 'Copy clean React code with zero locked runtime.' },
];

/**
 * CultWizardExpandable — compact multi-step setup wizard with animated
 * step transitions and progress track.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultWizardExpandable({ className = '' }) {
  const [idx, setIdx] = useState(0);
  const s = STAGES[idx];

  return (
    <div className={`w-full max-w-[330px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 ${className}`}>
      <div className="flex gap-1.5">
        {STAGES.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Go to step ${i + 1}`}
            onClick={() => setIdx(i)}
            className={`h-1.5 flex-1 cursor-pointer rounded-full transition-colors ${
              i <= idx ? 'bg-[var(--component-accent-fill,#0071eb)]' : 'bg-[var(--sunken)]'
            }`}
          />
        ))}
      </div>

      <div className="mt-4 min-h-[72px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.18 }}
          >
            <p className="text-[11px] font-semibold tabular-nums text-[var(--component-accent,#007aff)]">
              Step {idx + 1} of {STAGES.length}
            </p>
            <h3 className="mt-0.5 text-[16px] font-semibold text-[var(--text-primary)]">{s.title}</h3>
            <p className="mt-1 text-[12px] leading-relaxed text-[var(--text-secondary)]">{s.desc}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <button
          type="button"
          disabled={idx === 0}
          onClick={() => setIdx((i) => Math.max(0, i - 1))}
          className="cursor-pointer rounded-full px-3 py-1.5 text-[12px] font-semibold text-[var(--text-secondary)] hover:bg-[var(--sunken)] disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          Back
        </button>
        <button
          type="button"
          onClick={() => setIdx((i) => (i + 1) % STAGES.length)}
          className="cursor-pointer rounded-full bg-[var(--component-accent-fill,#0071eb)] px-4 py-1.5 text-[12px] font-semibold text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          {idx === STAGES.length - 1 ? 'Restart' : 'Next'}
        </button>
      </div>
    </div>
  );
}

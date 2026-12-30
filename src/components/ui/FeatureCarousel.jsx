import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

/**
 * FeatureCarousel — step-indexed feature showcase card with horizontal selector pills.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function FeatureCarousel({ steps = [], className = '' }) {
  const [idx, setIdx] = useState(0);
  const reduceMotion = useReducedMotion();
  const active = steps[idx];

  return (
    <div className={`w-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 ${className}`}>
      <div className="mb-4 flex gap-1.5">
        {steps.map((s, i) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={i === idx}
            onClick={() => setIdx(i)}
            className={`h-1.5 flex-1 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)] ${
              i === idx ? 'bg-[var(--component-accent)]' : 'bg-[var(--border)]'
            }`}
          />
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={active?.id}
          initial={reduceMotion ? false : { opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -10 }}
          transition={{ duration: 0.22 }}
          className="min-h-[84px]"
        >
          <p className="text-[12px] font-semibold text-[var(--component-accent)]">{active?.label}</p>
          <h3 className="mt-1 text-[17px] font-semibold text-[var(--text-primary)]">{active?.title}</h3>
          <p className="mt-1 text-[13px] leading-relaxed text-[var(--text-secondary)]">{active?.body}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

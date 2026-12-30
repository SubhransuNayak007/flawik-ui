import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const TABS = [
  { id: 'overview', label: 'Overview', body: 'Monochrome shell designed for crisp readability.' },
  { id: 'motion', label: 'Motion', body: 'Spring physics tuned to settle smoothly without bounce.' },
  { id: 'tokens', label: 'Tokens', body: 'Pure neutral ramp paired with one blue focus accent.' },
];

/**
 * CultDirectionTabs — tabs animating incoming panel content from left or right by tab direction.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultDirectionTabs() {
  const [[idx, dir], setState] = useState([0, 1]);
  const reduceMotion = useReducedMotion();

  const pick = (next) => setState([next, next > idx ? 1 : -1]);
  const active = TABS[idx];

  return (
    <div className="w-full max-w-[340px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
      <div className="mb-3 flex gap-1 rounded-xl bg-[var(--sunken)] p-1">
        {TABS.map((t, i) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={i === idx}
            onClick={() => pick(i)}
            className={`flex-1 rounded-lg py-1.5 text-[12px] font-semibold focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] ${
              i === idx ? 'bg-[var(--surface)] text-[var(--component-accent)] shadow-xs' : 'text-[var(--text-secondary)]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="overflow-hidden">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.p
            key={active.id}
            initial={reduceMotion ? false : { opacity: 0, x: dir * 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -dir * 24 }}
            transition={{ duration: 0.2 }}
            className="min-h-[40px] text-[13px] leading-relaxed text-[var(--text-secondary)]"
          >
            {active.body}
          </motion.p>
        </AnimatePresence>
      </div>
    </div>
  );
}

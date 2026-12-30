import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

function DigitDrum({ digit, reduceMotion }) {
  return (
    <div className="relative flex h-14 w-10 items-center justify-center overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--elevated)]">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={digit}
          initial={reduceMotion ? { opacity: 0 } : { y: -28, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={reduceMotion ? { opacity: 0 } : { y: 28, opacity: 0, transition: { duration: 0.14 } }}
          transition={{ type: 'spring', stiffness: 380, damping: 28 }}
          className="font-mono text-[28px] font-semibold tabular-nums text-[var(--text-primary)]"
        >
          {digit}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

/**
 * CultRollingNumber — mechanical odometer-style rolling digit counter with
 * spring drum transitions and quick step controls.
 * Inspired by nolly-studio/cult-ui (MIT).
 */
export default function CultRollingNumber({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [val, setVal] = useState(485);
  const digits = String(Math.max(0, Math.min(9999, val))).padStart(4, '0').split('');

  return (
    <div className={`w-full max-w-[340px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl ${className}`}>
      <p className="pb-3 text-center text-[12px] font-semibold text-[var(--text-secondary)]">Live catalog target</p>
      <div className="flex items-center justify-center gap-2">
        {digits.map((d, i) => (
          <DigitDrum key={i} digit={d} reduceMotion={reduceMotion} />
        ))}
      </div>
      <div className="mt-4 grid grid-cols-4 gap-1.5">
        {[
          { label: '-1', delta: -1 },
          { label: '+1', delta: 1 },
          { label: '+10', delta: 10 },
          { label: 'Rand', rand: true },
        ].map((btn) => (
          <button
            key={btn.label}
            type="button"
            onClick={() =>
              setVal((v) =>
                btn.rand ? Math.floor(100 + Math.random() * 880) : Math.max(0, Math.min(9999, v + btn.delta))
              )
            }
            className={`rounded-xl py-1.5 font-mono text-[11px] font-semibold transition-colors ${
              btn.label === '+10'
                ? 'bg-[var(--component-accent-fill)] text-white'
                : 'bg-[var(--sunken)] text-[var(--text-primary)] hover:border-[var(--component-accent)]'
            } ${FOCUS}`}
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
}

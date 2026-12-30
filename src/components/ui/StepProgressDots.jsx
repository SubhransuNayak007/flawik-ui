import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const TOTAL = 4;

/**
 * StepProgressDots — tactile multi-step indicator pairing pill expansion with Back/Next controls.
 * Adapted from michellesijiama/atomicmotion-ui (MIT).
 */
export default function StepProgressDots() {
  const [step, setStep] = useState(1);
  const reduceMotion = useReducedMotion();

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex items-center gap-2">
        {Array.from({ length: TOTAL }).map((_, i) => {
          const active = i === step;
          const done = i < step;
          return (
            <motion.button
              key={i}
              type="button"
              aria-label={`Step ${i + 1}`}
              aria-current={active ? 'step' : undefined}
              onClick={() => setStep(i)}
              animate={reduceMotion ? undefined : { scale: active ? 1.15 : 1 }}
              className={`h-2.5 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent)] ${
                active ? 'w-7 bg-[var(--component-accent)]' : done ? 'w-2.5 bg-[var(--text-primary)]' : 'w-2.5 bg-[var(--border-strong)]'
              }`}
            />
          );
        })}
      </div>
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={step === 0}
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          className="rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
        >
          Back
        </button>
        <button
          type="button"
          onClick={() => setStep((s) => (s + 1) % TOTAL)}
          className="rounded-xl bg-[var(--component-accent-fill)] px-3.5 py-1.5 text-[12px] font-semibold text-white focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
        >
          {step === TOTAL - 1 ? 'Restart' : 'Next'}
        </button>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Shield } from 'lucide-react';

const STEPS = ['Verify key', 'Check digest', 'Seal session'];

/**
 * CultSecurityCheckpoint — interactive step-by-step verification card
 * cycling cleanly through passkey confirmation stages.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultSecurityCheckpoint({ className = '' }) {
  const [step, setStep] = useState(0);
  const done = step >= STEPS.length;

  const advance = () => {
    if (done) setStep(0);
    else setStep((s) => s + 1);
  };

  return (
    <div className={`w-full max-w-[320px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 ${className}`}>
      <div className="flex items-center gap-3">
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
          done ? 'bg-[var(--component-accent-fill,#0071eb)] text-white' : 'bg-[var(--sunken)] text-[var(--text-primary)]'
        }`}>
          {done ? <Check className="h-5 w-5" aria-hidden="true" /> : <Shield className="h-5 w-5" aria-hidden="true" />}
        </div>
        <div>
          <p className="text-[13.5px] font-semibold text-[var(--text-primary)]">
            {done ? 'Session verified' : 'Security checkpoint'}
          </p>
          <p className="text-[11.5px] text-[var(--text-secondary)] tabular-nums">
            {done ? 'All 3 checks passed' : `Step ${step + 1} of ${STEPS.length}`}
          </p>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        {STEPS.map((label, i) => {
          const passed = i < step;
          return (
            <div key={label} className="flex items-center justify-between rounded-xl bg-[var(--sunken)] px-3 py-2 text-[12px]">
              <span className={passed ? 'font-semibold text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'}>{label}</span>
              <motion.span
                initial={false}
                animate={{ scale: passed ? 1 : 0.85, opacity: passed ? 1 : 0.4 }}
                className={`text-[11px] font-semibold ${passed ? 'text-[var(--component-accent,#007aff)]' : 'text-[var(--text-subtle)]'}`}
              >
                {passed ? 'Done' : 'Pending'}
              </motion.span>
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={advance}
        className="mt-4 w-full cursor-pointer rounded-full bg-[var(--component-accent-fill,#0071eb)] py-2 text-[12.5px] font-semibold text-white transition-transform active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
      >
        {done ? 'Run again' : `Complete: ${STEPS[step]}`}
      </button>
    </div>
  );
}

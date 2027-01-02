import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronRight, ChevronLeft, CheckCircle2 } from 'lucide-react';

const DEFAULT_STEPS = [
  {
    title: 'Browse the Feline Index',
    desc: 'Filter monochrome cards by temperament, coat, or favorite reading shelf.',
  },
  {
    title: 'Inspect Live Tokens',
    desc: 'Every component uses pure neutral greys and a single #007AFF focus accent.',
  },
  {
    title: 'Copy & Ship',
    desc: 'Drop standalone React 19 + Framer Motion code straight into your app.',
  },
];

/**
 * CultIntroDisclosure — compact multi-step feature walkthrough card with progress dots.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultIntroDisclosure({
  steps = DEFAULT_STEPS,
  className = '',
}) {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const reduced = useReducedMotion();

  const current = steps[step];

  return (
    <div
      className={`w-full max-w-[360px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-sm ${className}`}
    >
      {done ? (
        <div className="flex flex-col items-center py-4 text-center">
          <CheckCircle2 size={28} aria-hidden="true" className="text-[var(--component-accent,#007AFF)]" />
          <p className="mt-2 text-[14px] font-semibold text-[var(--text-primary)]">You are all set</p>
          <p className="mt-1 text-[12px] text-[var(--text-secondary)]">
            Explore the archive whenever you are ready.
          </p>
          <button
            type="button"
            onClick={() => {
              setDone(false);
              setStep(0);
            }}
            className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--elevated)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
          >
            Replay tour
          </button>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-semibold text-[var(--component-accent,#007AFF)]">
              STEP {step + 1} OF {steps.length}
            </span>
            <div className="flex gap-1">
              {steps.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 w-4 rounded-full transition-colors ${
                    i === step ? 'bg-[var(--component-accent,#007AFF)]' : 'bg-[var(--sunken)]'
                  }`}
                />
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={reduced ? { opacity: 1 } : { opacity: 0, x: 8 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduced ? { opacity: 0 } : { opacity: 0, x: -8 }}
              transition={{ duration: 0.16 }}
              className="mt-3 min-h-[72px]"
            >
              <h3 className="text-[15px] font-semibold text-[var(--text-primary)]">{current.title}</h3>
              <p className="mt-1 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
                {current.desc}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[12px] font-semibold text-[var(--text-secondary)] disabled:opacity-40 hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
            >
              <ChevronLeft size={14} aria-hidden="true" />
              Back
            </button>
            <button
              type="button"
              onClick={() => {
                if (step < steps.length - 1) setStep((s) => s + 1);
                else setDone(true);
              }}
              className="inline-flex items-center gap-1 rounded-xl bg-[var(--component-accent-fill,#0071EB)] px-3.5 py-1.5 text-[12px] font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
            >
              {step < steps.length - 1 ? 'Next' : 'Finish'}
              <ChevronRight size={14} aria-hidden="true" />
            </button>
          </div>
        </>
      )}
    </div>
  );
}

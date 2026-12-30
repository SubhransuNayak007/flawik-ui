import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, ChevronLeft, ChevronRight } from 'lucide-react';

const STEPS = [
  { id: 'theme', title: 'Choose polarity', body: 'Start with pure greyscale light or dark surfaces backed by semantic tokens.' },
  { id: 'accent', title: 'Lock one accent', body: 'Reserve Flawik blue exclusively for active states, progress, and focus outlines.' },
  { id: 'ship', title: 'Verify & ship', body: 'Confirm monochrome scan exits zero and every interactive control handles keyboard focus.' },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * SmoothAnimatedStepper — multi-step wizard with GPU scaleX progress bar,
 * spring step transitions, clickable step badges, and completion state.
 * Inspired by educlopez/smoothui (MIT).
 */
export default function SmoothAnimatedStepper({ className = '' }) {
  const reduceMotion = useReducedMotion();
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  const cur = STEPS[step];
  const progress = done ? 1 : (step + 1) / STEPS.length;

  return (
    <div className={`w-full max-w-[420px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl ${className}`}>
      <div className="flex items-center justify-between gap-2 pb-3">
        {STEPS.map((s, i) => {
          const complete = done || i < step;
          const active = !done && i === step;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => { setDone(false); setStep(i); }}
              className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                active
                  ? 'bg-[var(--component-accent-fill)] text-white'
                  : complete
                  ? 'bg-[var(--component-accent)]/12 text-[var(--component-accent)]'
                  : 'bg-[var(--sunken)] text-[var(--text-secondary)]'
              } ${FOCUS}`}
            >
              {complete ? <Check className="h-3 w-3" /> : <span className="font-mono">{i + 1}</span>}
              <span className="hidden sm:inline">{s.title.split(' ')[0]}</span>
            </button>
          );
        })}
      </div>

      <div className="h-1.5 overflow-hidden rounded-full bg-[var(--sunken)]">
        <div
          aria-hidden="true"
          className="h-full w-full origin-left rounded-full bg-[var(--component-accent)] transition-transform duration-300"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      <div className="relative my-4 min-h-[96px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--elevated)] p-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {done ? (
            <motion.div
              key="done"
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-start gap-1"
            >
              <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[var(--component-accent)]">
                <Check className="h-3.5 w-3.5" />
                Setup complete
              </span>
              <p className="text-[13px] text-[var(--text-secondary)]">Your specimen theme passed every design token check.</p>
            </motion.div>
          ) : (
            <motion.div
              key={cur.id}
              initial={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: -24, transition: { duration: 0.12 } }}
              transition={{ type: 'spring', stiffness: 360, damping: 30 }}
            >
              <p className="text-[15px] font-semibold text-[var(--text-primary)]">{cur.title}</p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-[var(--text-secondary)]">{cur.body}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex items-center justify-between">
        <button
          type="button"
          disabled={step === 0 && !done}
          onClick={() => { if (done) setDone(false); else setStep((s) => Math.max(0, s - 1)); }}
          className={`flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] disabled:opacity-40 ${FOCUS}`}
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Back
        </button>
        <button
          type="button"
          onClick={() => {
            if (done) { setDone(false); setStep(0); }
            else if (step < STEPS.length - 1) setStep((s) => s + 1);
            else setDone(true);
          }}
          className={`flex items-center gap-1 rounded-xl bg-[var(--component-accent-fill)] px-4 py-1.5 text-[12px] font-semibold text-white ${FOCUS}`}
        >
          {done ? 'Restart' : step < STEPS.length - 1 ? 'Next' : 'Finish'}
          {!done && <ChevronRight className="h-3.5 w-3.5" />}
        </button>
      </div>
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, LoaderCircle } from 'lucide-react';

const SOFT_EASE = [0.22, 1, 0.36, 1];

const DEFAULT_STEPS = [
  { id: '1', label: 'Reading the cat nap schedule', detail: '3 entries found' },
  { id: '2', label: 'Checking salmon treat inventory', detail: '6 family bags left' },
  { id: '3', label: 'Picking the sunniest windowsill', detail: 'South-facing rug' },
  { id: '4', label: 'Drafting a gentle reminder for Mochi', detail: 'Scheduled for 16:00' },
];

export default function AgentStreamLog({
  steps = DEFAULT_STEPS,
  stepMs = 820,
  runKey = 0,
  className = '',
}) {
  const [revealed, setRevealed] = useState(0);

  useEffect(() => {
    const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      const id = window.setTimeout(() => setRevealed(steps.length), 0);
      return () => window.clearTimeout(id);
    }
    const timers = [];
    timers.push(window.setTimeout(() => setRevealed(1), 160));
    for (let i = 2; i <= steps.length; i++) {
      timers.push(window.setTimeout(() => setRevealed(i), 160 + (i - 1) * stepMs));
    }
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [steps.length, stepMs, runKey]);

  if (!steps.length) {
    return (
      <div className={`w-full max-w-[420px] rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-4 text-[12.5px] text-[var(--text-subtle)] shadow-[0_10px_28px_-16px_rgba(0,0,0,0.18)] ${className}`}>
        No steps queued.
      </div>
    );
  }

  return (
    <div className={`w-full max-w-[420px] rounded-[22px] border border-[var(--border)] bg-[var(--surface)] p-4 shadow-[0_10px_28px_-16px_rgba(0,0,0,0.18)] ${className}`}>
      <div className="mb-3 flex items-center justify-between gap-2 text-[12.5px] font-medium text-[var(--text-secondary)]">
        <span>{revealed < steps.length ? 'Working through tasks…' : 'All steps complete'}</span>
        <span className="font-mono text-[11px] tabular-nums text-[var(--text-subtle)]">
          {revealed}/{steps.length}
        </span>
      </div>

      <ol className="relative space-y-2.5 pl-6">
        <span
          aria-hidden="true"
          className="absolute bottom-2 left-[9px] top-2 w-px bg-[var(--border)]"
        />
        {steps.slice(0, revealed).map((step, i) => {
          const isCurrent = i === revealed - 1 && revealed < steps.length;
          return (
            <motion.li
              key={`${runKey}-${step.id}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.34, ease: SOFT_EASE }}
              className="relative flex items-start justify-between gap-3"
            >
              <span
                aria-hidden="true"
                className={`absolute -left-6 top-0.5 grid h-[18px] w-[18px] place-items-center rounded-full border ${
                  isCurrent
                    ? 'border-[var(--component-accent,#007aff)] bg-[var(--surface)] text-[var(--component-accent,#007aff)]'
                    : 'border-[var(--border-strong)] bg-[var(--sunken)] text-[var(--text-primary)]'
                }`}
              >
                {isCurrent ? (
                  <LoaderCircle className="h-3 w-3 motion-safe:animate-spin" />
                ) : (
                  <Check className="h-2.5 w-2.5" strokeWidth={2.6} />
                )}
              </span>
              <div className="min-w-0">
                <p className={`text-[13.5px] leading-snug ${isCurrent ? 'font-semibold text-[var(--text-primary)]' : 'font-normal text-[var(--text-secondary)]'}`}>
                  {step.label}
                </p>
                {step.detail && (
                  <p className="mt-0.5 font-mono text-[11px] text-[var(--text-subtle)]">{step.detail}</p>
                )}
              </div>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}

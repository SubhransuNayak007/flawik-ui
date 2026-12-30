import React, { useEffect, useState } from 'react';
import { Check, LoaderCircle, RotateCcw } from 'lucide-react';

const TASKS = [
  'Read upstream MIT license',
  'Map component tokens',
  'Verify ESLint & build',
  'Publish to Flawik catalog',
];

/**
 * SmoothAiTaskList — live agent workflow checklist stepping cleanly
 * through pending, active, and completed states.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothAiTaskList({ className = '' }) {
  const [step, setStep] = useState(2);

  useEffect(() => {
    if (step >= TASKS.length) return undefined;
    const t = setTimeout(() => setStep((s) => s + 1), 1600);
    return () => clearTimeout(t);
  }, [step]);

  return (
    <div className={`w-full max-w-[330px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[12.5px] font-semibold text-[var(--text-primary)]">AI Task Run</span>
        <button
          type="button"
          onClick={() => setStep(0)}
          aria-label="Restart task list"
          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[var(--sunken)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          <RotateCcw className="h-3 w-3" aria-hidden="true" />
          Restart
        </button>
      </div>
      <ul className="space-y-2">
        {TASKS.map((label, i) => {
          const done = i < step;
          const active = i === step;
          return (
            <li key={label} className="flex items-center gap-2.5 rounded-xl bg-[var(--sunken)] px-3 py-2 text-[12px]">
              <span className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                done
                  ? 'bg-[var(--component-accent-fill,#0071eb)] text-white'
                  : active
                    ? 'text-[var(--component-accent,#007aff)]'
                    : 'border border-[var(--border-strong)]'
              }`}>
                {done ? <Check className="h-3 w-3" aria-hidden="true" /> : active ? <LoaderCircle className="h-3.5 w-3.5 animate-spin" aria-hidden="true" /> : null}
              </span>
              <span className={done || active ? 'font-semibold text-[var(--text-primary)]' : 'text-[var(--text-secondary)]'}>
                {label}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

import React, { useState } from 'react';
import { Check, Circle } from 'lucide-react';

const INITIAL = [
  { id: 1, title: 'Inspect upstream MIT license', done: true },
  { id: 2, title: 'Map tokens to greyscale + blue', done: true },
  { id: 3, title: 'Run Playwright route verification', done: false },
];

/**
 * KokonutAiPlan — interactive agent execution plan checklist toggling completion live.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiPlan() {
  const [steps, setSteps] = useState(INITIAL);
  const doneCount = steps.filter((s) => s.done).length;

  return (
    <div className="w-full max-w-[330px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[13px] font-semibold text-[var(--text-primary)]">Agent plan</span>
        <span className="font-mono text-[11px] font-semibold tabular-nums text-[var(--component-accent)]">{doneCount}/{steps.length}</span>
      </div>
      <div className="space-y-2">
        {steps.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSteps((prev) => prev.map((x) => (x.id === s.id ? { ...x, done: !x.done } : x)))}
            className="flex w-full items-center gap-2.5 rounded-xl bg-[var(--sunken)] px-3 py-2 text-left text-[12px] font-medium focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
          >
            {s.done ? (
              <Check className="h-4 w-4 shrink-0 text-[var(--component-accent)]" aria-hidden="true" />
            ) : (
              <Circle className="h-4 w-4 shrink-0 text-[var(--text-subtle)]" aria-hidden="true" />
            )}
            <span className={s.done ? 'text-[var(--text-secondary)] line-through' : 'text-[var(--text-primary)]'}>{s.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

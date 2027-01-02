import React, { useState } from 'react';
import { Check } from 'lucide-react';

const DEFAULT_TASKS = [
  { id: 'profile', label: 'Name your cat archive' },
  { id: 'theme', label: 'Verify neutral-100 & #007AFF tokens' },
  { id: 'specimen', label: 'Pin Moon Cat to shelf one' },
];

/**
 * CultOnboarding — interactive checklist card with progress meter and completion state.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultOnboarding({
  title = 'Library Setup',
  tasks = DEFAULT_TASKS,
  className = '',
}) {
  const [completed, setCompleted] = useState(['profile']);

  const toggle = (id) => {
    setCompleted((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const pct = Math.round((completed.length / tasks.length) * 100);

  return (
    <div
      className={`w-full max-w-[340px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-sm ${className}`}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-[14px] font-semibold text-[var(--text-primary)]">{title}</h3>
        <span className="font-mono text-[11px] font-semibold text-[var(--component-accent,#007AFF)] tabular-nums">
          {pct}%
        </span>
      </div>
      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--sunken)]">
        <div
          className="h-full rounded-full bg-[var(--component-accent,#007AFF)] transition-transform duration-300 origin-left"
          style={{ transform: `scaleX(${pct / 100})` }}
        />
      </div>

      <ul className="mt-3 space-y-1.5">
        {tasks.map((t) => {
          const done = completed.includes(t.id);
          return (
            <li key={t.id}>
              <button
                type="button"
                aria-pressed={done}
                onClick={() => toggle(t.id)}
                className="flex w-full items-center gap-2.5 rounded-xl border border-transparent px-2.5 py-2 text-left hover:bg-[var(--elevated)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
              >
                <span
                  className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-md border ${
                    done
                      ? 'border-[var(--component-accent,#007AFF)] bg-[var(--component-accent-fill,#0071EB)] text-white'
                      : 'border-[var(--border-strong)] bg-[var(--surface)]'
                  }`}
                >
                  {done && <Check size={11} aria-hidden="true" />}
                </span>
                <span
                  className={`text-[12.5px] ${
                    done
                      ? 'line-through text-[var(--text-subtle)]'
                      : 'font-semibold text-[var(--text-primary)]'
                  }`}
                >
                  {t.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

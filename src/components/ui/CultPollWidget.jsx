import React, { useState } from 'react';
import { Check } from 'lucide-react';

const BASE = [
  { id: 'orb', label: 'Canvas particle orbs', votes: 42 },
  { id: 'glass', label: 'Liquid glass docks', votes: 31 },
  { id: 'charts', label: 'Interactive SVG charts', votes: 27 },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * CultPollWidget — interactive voting card with animated scaleX share bars
 * and live percentage recalculation.
 * Inspired by nolly-studio/cult-ui (MIT).
 */
export default function CultPollWidget({ className = '' }) {
  const [choice, setChoice] = useState('orb');
  const total = BASE.reduce((sum, o) => sum + o.votes + (choice === o.id ? 1 : 0), 0);

  return (
    <div className={`w-full max-w-[390px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl ${className}`}>
      <p className="text-[14px] font-semibold text-[var(--text-primary)]">Next React batch focus?</p>
      <p className="mt-0.5 font-mono text-[11px] tabular-nums text-[var(--text-secondary)]">{total} total votes</p>

      <div className="mt-3.5 space-y-2">
        {BASE.map((opt) => {
          const votes = opt.votes + (choice === opt.id ? 1 : 0);
          const pct = Math.round((votes / total) * 100);
          const active = choice === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              aria-pressed={active}
              onClick={() => setChoice(opt.id)}
              className={`relative w-full overflow-hidden rounded-2xl border px-3.5 py-2.5 text-left transition-colors ${
                active ? 'border-[var(--component-accent)]' : 'border-[var(--border)] hover:border-[var(--border-strong)]'
              } ${FOCUS}`}
            >
              <span
                aria-hidden="true"
                className={`absolute inset-0 origin-left transition-transform duration-300 ${
                  active ? 'bg-[var(--component-accent)]/14' : 'bg-[var(--sunken)]'
                }`}
                style={{ transform: `scaleX(${pct / 100})` }}
              />
              <span className="relative z-10 flex items-center justify-between gap-2 text-[12px]">
                <span className={`inline-flex items-center gap-1.5 ${active ? 'font-semibold text-[var(--component-accent)]' : 'text-[var(--text-primary)]'}`}>
                  {active && <Check className="h-3.5 w-3.5" />}
                  {opt.label}
                </span>
                <span className="font-mono text-[11px] font-semibold tabular-nums text-[var(--text-secondary)]">{pct}%</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

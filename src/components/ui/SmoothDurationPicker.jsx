import React, { useState } from 'react';
import { Clock } from 'lucide-react';

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * SmoothDurationPicker — interactive hours/minutes selector calculating total
 * minutes and offering quick duration presets.
 * Inspired by educlopez/smoothui (MIT).
 */
export default function SmoothDurationPicker({ className = '' }) {
  const [hours, setHours] = useState(1);
  const [mins, setMins] = useState(30);
  const total = hours * 60 + mins;

  return (
    <div className={`w-full max-w-[360px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl ${className}`}>
      <div className="flex items-center justify-between pb-3">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4 text-[var(--component-accent)]" />
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">Nap Duration</p>
        </div>
        <span className="rounded-full bg-[var(--component-accent)]/12 px-2.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-[var(--component-accent)]">
          {total} min
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--elevated)] p-3 text-center">
          <p className="font-mono text-[26px] font-semibold tabular-nums text-[var(--text-primary)]">{hours}h</p>
          <div className="mt-2 flex justify-center gap-1.5">
            <button type="button" onClick={() => setHours((h) => Math.max(0, h - 1))} className={`h-7 w-9 rounded-lg bg-[var(--surface)] text-[13px] font-semibold ${FOCUS}`}>-</button>
            <button type="button" onClick={() => setHours((h) => Math.min(8, h + 1))} className={`h-7 w-9 rounded-lg bg-[var(--component-accent-fill)] text-[13px] font-semibold text-white ${FOCUS}`}>+</button>
          </div>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--elevated)] p-3 text-center">
          <p className="font-mono text-[26px] font-semibold tabular-nums text-[var(--text-primary)]">{String(mins).padStart(2, '0')}m</p>
          <div className="mt-2 flex justify-center gap-1.5">
            <button type="button" onClick={() => setMins((m) => (m + 45) % 60)} className={`h-7 w-9 rounded-lg bg-[var(--surface)] text-[13px] font-semibold ${FOCUS}`}>-</button>
            <button type="button" onClick={() => setMins((m) => (m + 15) % 60)} className={`h-7 w-9 rounded-lg bg-[var(--component-accent-fill)] text-[13px] font-semibold text-white ${FOCUS}`}>+</button>
          </div>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-1.5">
        {[
          { label: '20m', h: 0, m: 20 },
          { label: '45m', h: 0, m: 45 },
          { label: '1h 30m', h: 1, m: 30 },
        ].map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => { setHours(p.h); setMins(p.m); }}
            className={`rounded-xl bg-[var(--sunken)] py-1.5 font-mono text-[11px] font-semibold text-[var(--text-primary)] hover:text-[var(--component-accent)] ${FOCUS}`}
          >
            {p.label}
          </button>
        ))}
      </div>
    </div>
  );
}

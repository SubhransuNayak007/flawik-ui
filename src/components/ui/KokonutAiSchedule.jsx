import React, { useState } from 'react';
import { CalendarClock } from 'lucide-react';

const SLOTS = ['09:00', '13:30', '16:00', '20:00'];

/**
 * KokonutAiSchedule — scheduled prompt card allowing time-slot
 * selection and instant pause/resume state.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiSchedule({ className = '' }) {
  const [slot, setSlot] = useState('09:00');
  const [paused, setPaused] = useState(false);

  return (
    <div className={`w-full max-w-[330px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--sunken)] text-[var(--component-accent,#007aff)]">
            <CalendarClock className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <p className="text-[13px] font-semibold text-[var(--text-primary)]">Morning digest</p>
            <p className="text-[11.5px] text-[var(--text-secondary)] tabular-nums">
              {paused ? 'Paused' : `Runs daily at ${slot}`}
            </p>
          </div>
        </div>
        <button
          type="button"
          aria-pressed={paused}
          onClick={() => setPaused((v) => !v)}
          className="cursor-pointer rounded-full bg-[var(--sunken)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          {paused ? 'Resume' : 'Pause'}
        </button>
      </div>
      <div className="mt-3.5 grid grid-cols-4 gap-1.5">
        {SLOTS.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={slot === t}
            onClick={() => { setSlot(t); setPaused(false); }}
            className={`cursor-pointer rounded-xl py-1.5 text-[11.5px] font-semibold tabular-nums transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
              slot === t ? 'bg-[var(--component-accent-fill,#0071eb)] text-white' : 'bg-[var(--sunken)] text-[var(--text-secondary)]'
            }`}
          >
            {t}
          </button>
        ))}
      </div>
    </div>
  );
}

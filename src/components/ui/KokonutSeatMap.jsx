import React, { useState } from 'react';

const ROWS = ['A', 'B', 'C', 'D'];
const COLS = [1, 2, 3, 4, 5, 6];
const TAKEN = new Set(['A2', 'B5', 'C3', 'C4', 'D1']);
const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * KokonutSeatMap — interactive reading-room seat selector with occupied seats,
 * multi-selection toggle, live count summary, and Clear action.
 * Inspired by kokonut-labs/kokonutui (MIT).
 */
export default function KokonutSeatMap({ className = '' }) {
  const [picked, setPicked] = useState(() => new Set(['A4', 'B4']));

  const toggle = (id) => {
    if (TAKEN.has(id)) return;
    setPicked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className={`w-full max-w-[380px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl ${className}`}>
      <div className="flex items-center justify-between pb-3">
        <div>
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">Reading Room Seats</p>
          <p className="text-[11px] text-[var(--text-secondary)]">Pick quiet spots near the east window</p>
        </div>
        <span className="rounded-full bg-[var(--component-accent)]/12 px-2.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-[var(--component-accent)]">
          {picked.size} picked
        </span>
      </div>

      <div className="mb-3 rounded-xl bg-[var(--sunken)] py-1.5 text-center font-mono text-[10px] font-semibold text-[var(--text-secondary)]">
        East sunbeam window
      </div>

      <div className="space-y-2">
        {ROWS.map((r) => (
          <div key={r} className="grid grid-cols-7 items-center gap-1.5">
            <span className="font-mono text-[11px] font-semibold text-[var(--text-subtle)]">{r}</span>
            {COLS.map((c) => {
              const id = `${r}${c}`;
              const isTaken = TAKEN.has(id);
              const isSel = picked.has(id);
              return (
                <button
                  key={id}
                  type="button"
                  disabled={isTaken}
                  aria-label={`Seat ${id}${isTaken ? ' occupied' : isSel ? ' selected' : ' available'}`}
                  aria-pressed={isSel}
                  onClick={() => toggle(id)}
                  className={`flex h-9 items-center justify-center rounded-xl font-mono text-[10px] font-semibold transition-transform active:scale-95 ${
                    isTaken
                      ? 'cursor-not-allowed bg-[var(--sunken)] text-[var(--text-subtle)] line-through opacity-60'
                      : isSel
                      ? 'bg-[var(--component-accent-fill)] text-white shadow-sm'
                      : 'border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--component-accent)]'
                  } ${FOCUS}`}
                >
                  {c}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-3 text-[11px]">
        <span className="truncate font-mono text-[var(--text-secondary)]">
          {picked.size > 0 ? [...picked].sort().join(', ') : 'None selected'}
        </span>
        <button
          type="button"
          onClick={() => setPicked(new Set())}
          disabled={picked.size === 0}
          className={`ml-2 font-semibold text-[var(--component-accent)] disabled:opacity-40 ${FOCUS}`}
        >
          Clear
        </button>
      </div>
    </div>
  );
}

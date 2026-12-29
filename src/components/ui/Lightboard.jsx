import React, { useState } from 'react';

/**
 * Lightboard — interactive dot-matrix LED sign board where clicking or
 * sweeping across dots toggles blue illumination.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
const COLS = 18;
const ROWS = 7;

export default function Lightboard() {
  const [lit, setLit] = useState(() => new Set(['2-1', '2-2', '2-3', '2-4', '2-5', '3-1', '3-3', '4-1', '6-1', '6-2', '6-3', '6-4', '6-5', '7-5', '8-5', '10-1', '10-2', '10-3', '10-4', '10-5', '11-1', '11-3', '12-1', '12-2', '12-3', '12-4', '12-5', '14-1', '14-2', '14-3', '14-4', '14-5', '15-5']));
  const [painting, setPainting] = useState(false);

  const toggle = (key) => {
    setLit((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div
        onPointerUp={() => setPainting(false)}
        onPointerLeave={() => setPainting(false)}
        className="grid gap-1.5 rounded-[24px] border border-[var(--border-strong)] bg-[#0A0A0A] p-4 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.55)]"
        style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
      >
        {Array.from({ length: ROWS * COLS }, (_, idx) => {
          const r = Math.floor(idx / COLS);
          const c = idx % COLS;
          const key = `${c}-${r}`;
          const active = lit.has(key);
          return (
            <button
              key={key}
              type="button"
              aria-label={`LED ${c},${r}`}
              aria-pressed={active}
              onPointerDown={() => {
                setPainting(true);
                toggle(key);
              }}
              onPointerEnter={() => {
                if (painting) toggle(key);
              }}
              className={`h-3.5 w-3.5 cursor-pointer rounded-full transition-colors sm:h-4 sm:w-4 focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#4da3ff)] ${
                active
                  ? 'bg-[var(--component-accent,#4da3ff)] shadow-[0_0_8px_rgba(77,163,255,0.75)]'
                  : 'bg-neutral-800 hover:bg-neutral-600'
              }`}
            />
          );
        })}
      </div>
      <button
        type="button"
        onClick={() => setLit(new Set())}
        className="cursor-pointer rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1 text-[12px] font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)]"
      >
        Clear board
      </button>
    </div>
  );
}

import React, { useState } from 'react';
import { Check } from 'lucide-react';

const FRAMES = Array.from({ length: 9 }, (_, i) => ({
  id: `F0${i + 1}`,
  title: ['East Sill', 'Paper Box', 'Oak Shelf', 'Warm Rug', 'Bench', 'Hallway', 'Sunbeam', 'Notebook', 'Blanket'][i],
  tone: i % 3 === 0 ? 'from-[#0071EB]/75 to-[#0A0A0A]' : i % 3 === 1 ? 'from-[#404040] to-[#0A0A0A]' : 'from-[#737373] to-[#171717]',
}));

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * KokonutContactSheet — interactive 3x3 proof sheet supporting multi-frame
 * selection picks and instant selected-ID summary.
 * Inspired by kokonut-labs/kokonutui (MIT).
 */
export default function KokonutContactSheet({ className = '' }) {
  const [selected, setSelected] = useState(() => new Set(['F01', 'F05']));

  const toggle = (id) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className={`w-full max-w-[390px] rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-4 shadow-xl ${className}`}>
      <div className="flex items-center justify-between pb-3">
        <div>
          <p className="text-[14px] font-semibold text-[var(--text-primary)]">Contact Sheet</p>
          <p className="font-mono text-[11px] tabular-nums text-[var(--text-secondary)]">
            {selected.size} of {FRAMES.length} selected
          </p>
        </div>
        <button
          type="button"
          onClick={() => setSelected(new Set())}
          disabled={selected.size === 0}
          className={`rounded-lg px-2 py-1 text-[11px] font-semibold text-[var(--component-accent)] disabled:opacity-40 ${FOCUS}`}
        >
          Clear
        </button>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {FRAMES.map((f) => {
          const picked = selected.has(f.id);
          return (
            <button
              key={f.id}
              type="button"
              aria-pressed={picked}
              aria-label={`Select frame ${f.id} ${f.title}`}
              onClick={() => toggle(f.id)}
              className={`group relative overflow-hidden rounded-xl border p-0 text-left transition-transform active:scale-95 ${
                picked ? 'border-[var(--component-accent)] ring-2 ring-[var(--component-accent)]/40' : 'border-[var(--border)]'
              } ${FOCUS}`}
            >
              <div className={`aspect-[4/3] w-full bg-gradient-to-br ${f.tone}`} />
              <div className="flex items-center justify-between bg-[var(--elevated)] px-2 py-1">
                <span className="font-mono text-[10px] font-semibold text-[var(--text-primary)]">{f.id}</span>
                {picked && <Check className="h-3 w-3 text-[var(--component-accent)]" />}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

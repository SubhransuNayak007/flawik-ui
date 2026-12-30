import React, { useState } from 'react';
import { X } from 'lucide-react';

const ALL = ['Glass', 'Motion', 'Icons', 'Styles'];

/**
 * TwentyFirstMultiselect — compact multi-value chip selector with add/remove toggles.
 * Adapted from serafimcloud/21st (MIT).
 */
export default function TwentyFirstMultiselect() {
  const [selected, setSelected] = useState(['Glass', 'Icons']);
  const toggle = (item) => setSelected((p) => (p.includes(item) ? p.filter((x) => x !== item) : [...p, item]));

  return (
    <div className="w-full max-w-[320px] space-y-2.5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5 shadow-sm">
      <div className="flex min-h-[34px] flex-wrap gap-1.5 rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1.5">
        {selected.length === 0 && <span className="px-1.5 py-0.5 text-[12px] text-[var(--text-subtle)]">Select sets...</span>}
        {selected.map((s) => (
          <span key={s} className="inline-flex items-center gap-1 rounded-lg bg-[var(--component-accent-fill)] px-2 py-0.5 text-[11px] font-semibold text-white">
            {s}
            <button type="button" aria-label={`Remove ${s}`} onClick={() => toggle(s)}><X className="h-3 w-3" aria-hidden="true" /></button>
          </span>
        ))}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {ALL.filter((x) => !selected.includes(x)).map((item) => (
          <button key={item} type="button" onClick={() => toggle(item)} className="rounded-lg border border-[var(--border)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-primary)] hover:border-[var(--component-accent)]">
            + {item}
          </button>
        ))}
      </div>
    </div>
  );
}

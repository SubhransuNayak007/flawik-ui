import React, { useState } from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';

const START = ['Sunlit sill', 'Wool blanket', 'Cardboard box'];

/**
 * KiboList — grouped task list supporting one-click column promotion.
 * Adapted from shadcnblocks/kibo (MIT).
 */
export default function KiboList() {
  const [items, setItems] = useState(START);
  const move = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= items.length) return;
    const copy = [...items];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    setItems(copy);
  };

  return (
    <div className="w-full max-w-[300px] divide-y divide-[var(--border)] rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
      {items.map((label, i) => (
        <div key={label} className="flex items-center justify-between px-4 py-3 text-[13px] font-semibold text-[var(--text-primary)]">
          <span>{label}</span>
          <span className="flex gap-1">
            <button type="button" aria-label={`Move ${label} up`} disabled={i === 0} onClick={() => move(i, -1)} className="rounded p-1 hover:bg-[var(--sunken)] disabled:opacity-30">
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button type="button" aria-label={`Move ${label} down`} disabled={i === items.length - 1} onClick={() => move(i, 1)} className="rounded p-1 hover:bg-[var(--sunken)] disabled:opacity-30">
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </span>
        </div>
      ))}
    </div>
  );
}

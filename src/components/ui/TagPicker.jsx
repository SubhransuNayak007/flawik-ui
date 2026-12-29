import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';

/**
 * TagPicker — interactive multi-tag selector with instant add/remove pills.
 * Adapted from shadcnblocks/kibo (MIT).
 */
export default function TagPicker({ available = [], className = '' }) {
  const [selected, setSelected] = useState(available.slice(0, 2));
  const toggle = (tag) => {
    setSelected((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  return (
    <div className={`w-full max-w-[380px] rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-5 ${className}`}>
      <div className="flex min-h-[40px] flex-wrap items-center gap-1.5 pb-3 border-b border-[var(--border)]">
        {selected.length ? selected.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => toggle(tag)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[var(--component-accent-fill,#0071eb)] px-3 py-1 text-[12px] font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            {tag}
            <X className="h-3 w-3" />
          </button>
        )) : (
          <span className="text-[12.5px] text-[var(--text-subtle)]">Pick traits below…</span>
        )}
      </div>
      <div className="flex flex-wrap gap-1.5 pt-3">
        {available.filter((t) => !selected.includes(t)).map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => toggle(tag)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--elevated)] px-3 py-1 text-[12px] font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--component-accent,#007aff)]"
          >
            <Plus className="h-3 w-3 text-[var(--text-subtle)]" />
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
}

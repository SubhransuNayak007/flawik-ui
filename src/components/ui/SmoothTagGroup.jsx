import React, { useState } from 'react';

const TAGS = ['Motion', 'Glass', 'Minimal', 'Accessible', 'SF Pro', 'Monochrome'];

/**
 * SmoothTagGroup — multi-select filter pill group toggling active blue accent chips.
 * Adapted from educlopez/smoothui (MIT).
 */
export default function SmoothTagGroup() {
  const [selected, setSelected] = useState(['Motion', 'Minimal']);

  const toggle = (tag) =>
    setSelected((prev) => (prev.includes(tag) ? prev.filter((x) => x !== tag) : [...prev, tag]));

  return (
    <div className="flex w-full max-w-[330px] flex-wrap justify-center gap-2">
      {TAGS.map((t) => {
        const active = selected.includes(t);
        return (
          <button
            key={t}
            type="button"
            aria-pressed={active}
            onClick={() => toggle(t)}
            className={`rounded-full border px-3.5 py-1.5 text-[12px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] ${
              active
                ? 'border-[var(--component-accent)] bg-[var(--component-accent-fill)] text-white'
                : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
            }`}
          >
            {t}
          </button>
        );
      })}
    </div>
  );
}

import React, { useId, useState } from 'react';
import FancyPixelateSvgFilter from './FancyPixelateSvgFilter';

export default function FancyPixelateSvgFilterShowcase() {
  const filterId = useId();
  const [size, setSize] = useState(12);
  const [enabled, setEnabled] = useState(true);

  return (
    <div className="flex w-full max-w-[480px] flex-col items-center gap-4 px-4">
      <div className="relative flex h-[220px] w-full items-center justify-center overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)] p-4">
        <FancyPixelateSvgFilter id={filterId} size={size} />
        <img
          src="/images/cats/moon-cat.jpg"
          alt="Moon cat portrait with SVG pixelate filter"
          className="h-full w-full rounded-2xl object-cover grayscale"
          style={enabled ? { filter: `url(#${filterId})` } : undefined}
        />
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setEnabled((v) => !v)}
          aria-pressed={enabled}
          className={`cursor-pointer rounded-xl px-3.5 py-1.5 text-[12px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
            enabled
              ? 'bg-[var(--component-accent-fill,#0071eb)] text-white'
              : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)]'
          }`}
        >
          {enabled ? 'Filter on' : 'Filter off'}
        </button>

        <div className="inline-flex items-center gap-1 rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
          {[6, 12, 20].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setSize(val)}
              className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-[12px] transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
                size === val
                  ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {val}px
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

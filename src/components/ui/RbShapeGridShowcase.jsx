import React, { useState } from 'react';
import RbShapeGrid from './RbShapeGrid';

export default function RbShapeGridShowcase() {
  const [shape, setShape] = useState('circle');

  return (
    <div className="flex w-full max-w-[520px] flex-col items-center gap-4 px-4">
      <RbShapeGrid shape={shape} />
      <div className="inline-flex rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-1">
        {['circle', 'square'].map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setShape(s)}
            className={`cursor-pointer rounded-lg px-3 py-1.5 text-[12px] capitalize focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007aff)] ${
              shape === s
                ? 'bg-[var(--surface)] font-semibold text-[var(--text-primary)] shadow-[0_1px_2px_rgba(0,0,0,0.08)]'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}

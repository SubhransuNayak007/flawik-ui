import React, { useState } from 'react';
import FancyElasticLine from './FancyElasticLine';

export default function FancyElasticLineShowcase() {
  const [isVertical, setIsVertical] = useState(false);

  return (
    <div className="flex w-full max-w-[480px] flex-col items-center gap-4 px-4">
      <div className="relative flex h-[180px] w-full items-center justify-center overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--surface)] px-6">
        <FancyElasticLine
          key={isVertical ? 'v' : 'h'}
          isVertical={isVertical}
          strokeWidth={2}
          className="text-[var(--component-accent,#007aff)]"
        />
        <p className="pointer-events-none absolute bottom-3 text-[11px] text-[var(--text-subtle)]">
          Pluck the guitar string with your cursor
        </p>
      </div>

      <button
        type="button"
        onClick={() => setIsVertical((v) => !v)}
        className="cursor-pointer rounded-xl border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--text-primary)] transition-colors hover:bg-[var(--sunken)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007aff)]"
      >
        Orientation: {isVertical ? 'Vertical' : 'Horizontal'}
      </button>
    </div>
  );
}

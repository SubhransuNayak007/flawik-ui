import React from 'react';
import InteractiveGridPattern from './InteractiveGridPattern';

export default function InteractiveGridPatternShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="relative h-52 w-full max-w-[360px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
        <InteractiveGridPattern cols={10} rows={6} />
        <span className="pointer-events-none absolute bottom-3 left-3 rounded-lg bg-[var(--surface)]/90 px-2.5 py-1 text-[12px] font-semibold text-[var(--text-primary)]">
          Hover squares to illuminate
        </span>
      </div>
    </div>
  );
}

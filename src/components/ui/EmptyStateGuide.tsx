import React, { useState } from 'react';
import { Cat, RotateCcw } from 'lucide-react';

export default function EmptyStateGuide() {
  const [seeded, setSeeded] = useState(false);

  return (
    <div className="flex w-full max-w-sm flex-col items-center rounded-3xl border border-dashed border-[var(--border-strong)] bg-[var(--elevated)] px-6 py-10 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] text-[var(--component-accent,#007aff)] shadow-sm">
        <Cat className="h-6 w-6" aria-hidden="true" />
      </div>
      <h4 className="text-[16px] font-semibold tracking-[-0.01em] text-[var(--text-primary)]">
        {seeded ? 'Starter shelf loaded' : 'No saved snippets yet'}
      </h4>
      <p className="mt-1.5 max-w-[260px] text-[13px] leading-relaxed text-[var(--text-secondary)]">
        {seeded
          ? 'Mochi placed three favorite components on your shelf.'
          : 'Bookmark any component in Flawik to keep it one click away.'}
      </p>
      <button
        type="button"
        onClick={() => setSeeded((v) => !v)}
        className="mt-5 inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-[13px] font-semibold text-[var(--accent-contrast)] outline-none transition-transform active:scale-95 focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
      >
        {seeded && <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />}
        <span>{seeded ? 'Reset empty state' : 'Add starter pack'}</span>
      </button>
    </div>
  );
}

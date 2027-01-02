import React, { useState } from 'react';

export default function PromptDiffCompare() {
  const [view, setView] = useState<'split' | 'after'>('split');

  return (
    <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
      <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--elevated)] px-4 py-2.5">
        <span className="text-[12px] font-semibold text-[var(--text-primary)]">Prompt refinement</span>
        <div className="inline-flex rounded-full bg-[var(--sunken)] p-0.5 text-[11px] font-semibold">
          {(['split', 'after'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setView(m)}
              className={`rounded-full px-2.5 py-0.5 capitalize outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
                view === m ? 'bg-[var(--surface)] text-[var(--text-primary)] shadow-sm' : 'text-[var(--text-subtle)]'
              }`}
            >
              {m === 'split' ? 'Compare' : 'Final only'}
            </button>
          ))}
        </div>
      </div>

      <div className={`grid gap-3 p-4 ${view === 'split' ? 'sm:grid-cols-2' : 'grid-cols-1'}`}>
        {view === 'split' && (
          <div className="rounded-xl border border-[var(--border)] bg-[var(--sunken)] p-3">
            <p className="mb-1.5 text-[11px] font-semibold text-[var(--text-subtle)]">Before</p>
            <p className="text-[12px] leading-relaxed text-[var(--text-secondary)]">
              Make a cool glowing card with gradients and icons.
            </p>
          </div>
        )}
        <div className="rounded-xl border border-[var(--component-accent,#007aff)] bg-[var(--component-accent,#007aff)]/5 p-3">
          <p className="mb-1.5 text-[11px] font-semibold text-[var(--component-accent,#007aff)]">After</p>
          <p className="text-[12px] leading-relaxed text-[var(--text-primary)]">
            Build a 1px hairline neutral card using semantic CSS tokens, spring tilt physics, one blue focus highlight, and cat copy.
          </p>
        </div>
      </div>
    </div>
  );
}

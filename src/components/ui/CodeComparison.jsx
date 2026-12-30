import React, { useState } from 'react';

/**
 * CodeComparison — clean side-by-side Before/After snippet diff panel with toggle tabs.
 * Adapted from magicuidesign/magicui (MIT).
 */
export default function CodeComparison({ beforeLabel = 'Before', afterLabel = 'After', beforeCode = '', afterCode = '', className = '' }) {
  const [view, setView] = useState('split');
  return (
    <div className={`w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] ${className}`}>
      <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--sunken)] px-3 py-2">
        <span className="text-[12px] font-semibold text-[var(--text-primary)]">Diff view</span>
        <div className="flex gap-1">
          {['split', 'before', 'after'].map((mode) => (
            <button
              key={mode}
              type="button"
              aria-pressed={view === mode}
              onClick={() => setView(mode)}
              className={`rounded-lg px-2 py-1 text-[11px] font-semibold capitalize focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] ${
                view === mode ? 'bg-[var(--component-accent-fill)] text-white' : 'text-[var(--text-secondary)] hover:bg-[var(--surface)]'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>
      <div className={`grid ${view === 'split' ? 'grid-cols-2 divide-x divide-[var(--border)]' : 'grid-cols-1'}`}>
        {view !== 'after' && (
          <pre className="overflow-x-auto p-3 font-mono text-[11px] leading-relaxed text-[var(--text-secondary)]">
            <div className="mb-1 text-[10px] font-semibold text-[var(--text-subtle)]">{beforeLabel}</div>
            {beforeCode}
          </pre>
        )}
        {view !== 'before' && (
          <pre className="overflow-x-auto bg-[var(--component-accent)]/5 p-3 font-mono text-[11px] leading-relaxed text-[var(--text-primary)]">
            <div className="mb-1 text-[10px] font-semibold text-[var(--component-accent)]">{afterLabel}</div>
            {afterCode}
          </pre>
        )}
      </div>
    </div>
  );
}

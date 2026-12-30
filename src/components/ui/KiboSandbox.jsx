import React, { useState } from 'react';

/**
 * KiboSandbox — split Code / Preview sandbox card with live editable headline.
 * Adapted from shadcnblocks/kibo (MIT).
 */
export default function KiboSandbox() {
  const [tab, setTab] = useState('preview');
  const [label, setLabel] = useState('Miso approves this button');

  return (
    <div className="w-full max-w-[360px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
      <div className="flex items-center justify-between border-b border-[var(--border)] bg-[var(--sunken)] px-3 py-2">
        <span className="text-[12px] font-semibold text-[var(--text-primary)]">Live sandbox</span>
        <div className="flex gap-1">
          {['preview', 'edit'].map((t) => (
            <button
              key={t}
              type="button"
              aria-pressed={tab === t}
              onClick={() => setTab(t)}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold capitalize ${
                tab === t ? 'bg-[var(--component-accent-fill)] text-white' : 'text-[var(--text-secondary)]'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="flex min-h-[120px] items-center justify-center p-5">
        {tab === 'preview' ? (
          <button
            type="button"
            className="rounded-xl bg-[var(--component-accent-fill)] px-4 py-2 text-[13px] font-semibold text-white"
          >
            {label}
          </button>
        ) : (
          <input
            type="text"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            aria-label="Edit preview button text"
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--sunken)] px-3 py-2 font-mono text-[12px] text-[var(--text-primary)] outline-none focus:border-[var(--component-accent)]"
          />
        )}
      </div>
    </div>
  );
}

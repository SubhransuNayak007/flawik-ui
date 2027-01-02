import React, { useState } from 'react';
import { Bookmark, Copy, Download, Share2, Sparkles } from 'lucide-react';

const ACTIONS = [
  { id: 'copy', label: 'Copy', icon: Copy },
  { id: 'save', label: 'Save', icon: Bookmark },
  { id: 'export', label: 'Export', icon: Download },
  { id: 'share', label: 'Share', icon: Share2 },
];

export default function ContextDockStrip() {
  const [selectedCount, setSelectedCount] = useState(3);
  const [status, setStatus] = useState('');

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--neutral-950,#0a0a0a)] px-2 py-1.5 text-white shadow-xl">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[12px] font-semibold" style={{ fontVariantNumeric: 'tabular-nums' }}>
          <Sparkles className="h-3.5 w-3.5 text-[var(--component-accent,#4da3ff)]" aria-hidden="true" />
          {selectedCount} selected
        </span>

        <span className="mx-1 h-4 w-px bg-white/20" aria-hidden="true" />

        {ACTIONS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              setStatus(`${label} applied to ${selectedCount} items`);
              window.setTimeout(() => setStatus(''), 1600);
            }}
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold text-white/85 outline-none transition-colors hover:bg-white/15 hover:text-white focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#4da3ff)]"
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      <div className="flex items-center gap-3 text-[12px] text-[var(--text-secondary)]">
        <button
          type="button"
          onClick={() => setSelectedCount((n) => (n >= 9 ? 1 : n + 1))}
          className="font-semibold text-[var(--component-accent,#007aff)] outline-none hover:underline focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          Cycle count
        </button>
        <span aria-live="polite">{status || 'Bulk action bar ready.'}</span>
      </div>
    </div>
  );
}

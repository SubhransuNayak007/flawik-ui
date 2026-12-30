import React, { useState } from 'react';

/**
 * CossContextMenu — right-click or button-triggered context action menu card.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossContextMenu() {
  const [open, setOpen] = useState(false);
  const [last, setLast] = useState('');

  return (
    <div className="relative flex flex-col items-center gap-2">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        onContextMenu={(e) => { e.preventDefault(); setOpen(true); }}
        className="rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--sunken)] px-6 py-8 text-[13px] font-medium text-[var(--text-secondary)]"
      >
        Right-click or click here
      </button>
      {open && (
        <div className="w-44 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-1 shadow-xl">
          {['Copy token', 'Duplicate', 'Archive'].map((a) => (
            <button key={a} type="button" onClick={() => { setLast(a); setOpen(false); }} className="block w-full rounded-lg px-3 py-1.5 text-left text-[12px] text-[var(--text-primary)] hover:bg-[var(--sunken)]">
              {a}
            </button>
          ))}
        </div>
      )}
      {last && <span className="text-[11px] font-semibold text-[var(--component-accent)]">Selected: {last}</span>}
    </div>
  );
}

import React, { useState } from 'react';

/**
 * CultFoldedCard — tactile folded-corner monochrome document card opening on toggle.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultFoldedCard() {
  const [open, setOpen] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setOpen((v) => !v)}
      className="relative w-[290px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 text-left shadow-sm"
    >
      <span
        aria-hidden="true"
        className={`absolute right-0 top-0 h-8 w-8 border-b border-l border-[var(--border-strong)] bg-[var(--sunken)] transition-transform ${open ? 'scale-125' : ''}`}
      />
      <p className="text-[11px] font-semibold text-[var(--component-accent)]">Note 07</p>
      <h3 className="mt-1 text-[16px] font-semibold text-[var(--text-primary)]">Folded Corner</h3>
      <p className="mt-1 text-[12px] text-[var(--text-secondary)]">{open ? 'Full checklist unfolded and ready to review.' : 'Click to unfold corner note.'}</p>
    </button>
  );
}

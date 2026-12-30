import React, { useState } from 'react';

/**
 * CossPreviewCard — hover/focus rich preview card anchored beneath an inline label.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossPreviewCard() {
  const [show, setShow] = useState(true);
  return (
    <div className="flex flex-col items-center gap-2">
      <button type="button" onMouseEnter={() => setShow(true)} onClick={() => setShow((v) => !v)} className="text-[14px] font-semibold text-[var(--component-accent)] underline underline-offset-4">
        @flawik/ui
      </button>
      {show && (
        <div className="w-[240px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3.5 shadow-lg">
          <p className="text-[13px] font-semibold text-[var(--text-primary)]">Flawik Library</p>
          <p className="mt-1 text-[12px] text-[var(--text-secondary)]">Monochrome React primitives paired with 55,417 icons.</p>
        </div>
      )}
    </div>
  );
}

// Original Flawik implementation inspired by the public Lightswind concept (MIT).
import React, { useState } from 'react';
export function LwSplitImageGrid() {
  const [open, setOpen] = useState(false);
  return (
    <button type="button" onClick={() => setOpen((o) => !o)} className="grid w-full max-w-[260px] grid-cols-2 transition-all duration-300" style={{ gap: open ? '12px' : '2px' }}>
      {['TL', 'TR', 'BL', 'BR'].map((k, i) => (
        <span key={k} className={`flex h-16 items-center justify-center rounded-xl border font-mono text-[11px] ${i === 0 ? 'border-[var(--component-accent)] bg-[var(--component-accent-fill)]/20 text-[var(--text-primary)]' : 'border-[var(--border-strong)] bg-neutral-900 text-neutral-300'}`}>{k}</span>
      ))}
    </button>
  );
}
export default LwSplitImageGrid;

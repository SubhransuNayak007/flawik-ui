import React, { useState } from 'react';

/**
 * TwentyFirstResizable — interactive split-pane layout resizing cleanly via slider handle.
 * Adapted from serafimcloud/21st (MIT).
 */
export default function TwentyFirstResizable() {
  const [split, setSplit] = useState(42);
  return (
    <div className="w-full max-w-[340px] space-y-2.5">
      <div className="flex h-28 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
        <div style={{ flexBasis: `${split}%` }} className="flex items-center justify-center bg-[var(--sunken)] text-[12px] font-semibold text-[var(--text-primary)]">
          Sidebar {split}%
        </div>
        <div className="w-[2px] shrink-0 bg-[var(--component-accent)]" aria-hidden="true" />
        <div className="flex flex-1 items-center justify-center text-[12px] font-semibold text-[var(--text-secondary)]">
          Canvas {100 - split}%
        </div>
      </div>
      <input type="range" min={25} max={75} value={split} aria-label="Split ratio" onChange={(e) => setSplit(Number(e.target.value))} className="w-full accent-[#007AFF]" />
    </div>
  );
}

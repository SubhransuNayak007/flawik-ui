import React, { useState } from 'react';
import { Maximize2, Minimize2 } from 'lucide-react';

/**
 * TwentyFirstFullscreenBtn — toggle button switching expand/compress preview icon state.
 * Adapted from serafimcloud/21st (MIT).
 */
export default function TwentyFirstFullscreenBtn() {
  const [full, setFull] = useState(false);
  return (
    <button type="button" aria-pressed={full} onClick={() => setFull((v) => !v)} className="inline-flex items-center gap-2 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-[13px] font-semibold text-[var(--text-primary)] shadow-xs hover:border-[var(--component-accent)]">
      {full ? <Minimize2 className="h-4 w-4 text-[var(--component-accent)]" aria-hidden="true" /> : <Maximize2 className="h-4 w-4 text-[var(--component-accent)]" aria-hidden="true" />}
      {full ? 'Exit fullscreen' : 'Fullscreen'}
    </button>
  );
}

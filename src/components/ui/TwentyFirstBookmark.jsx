import React, { useState } from 'react';
import { Bookmark } from 'lucide-react';

/**
 * TwentyFirstBookmark — crisp spring bookmark toggle pill with live count.
 * Adapted from serafimcloud/21st (MIT).
 */
export default function TwentyFirstBookmark() {
  const [saved, setSaved] = useState(false);
  return (
    <button
      type="button"
      aria-pressed={saved}
      onClick={() => setSaved((v) => !v)}
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors active:scale-95 focus-visible:outline-2 focus-visible:outline-[var(--component-accent)] ${
        saved
          ? 'border-[var(--component-accent)] bg-[var(--component-accent)]/12 text-[var(--component-accent)]'
          : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
      }`}
    >
      <Bookmark className={`h-4 w-4 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
      <span className="tabular-nums">{saved ? 'Saved (15)' : 'Save (14)'}</span>
    </button>
  );
}

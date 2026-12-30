import React, { useState } from 'react';
import { Star } from 'lucide-react';

/**
 * TwentyFirstGithubStars — crisp monochrome star button toggling active filled state.
 * Adapted from serafimcloud/21st (MIT).
 */
export default function TwentyFirstGithubStars() {
  const [starred, setStarred] = useState(false);
  return (
    <button type="button" aria-pressed={starred} onClick={() => setStarred((v) => !v)} className="inline-flex items-center overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[13px] font-semibold shadow-xs">
      <span className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[var(--text-primary)]">
        <Star className={`h-3.5 w-3.5 ${starred ? 'fill-[var(--component-accent)] text-[var(--component-accent)]' : 'text-[var(--text-secondary)]'}`} aria-hidden="true" />
        {starred ? 'Starred' : 'Star'}
      </span>
      <span className="border-l border-[var(--border)] bg-[var(--sunken)] px-3 py-2 font-mono text-[12px] tabular-nums text-[var(--text-secondary)]">
        {starred ? 'MIT+' : 'MIT'}
      </span>
    </button>
  );
}

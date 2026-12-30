import React, { useState } from 'react';
import { Check, Cloud, LoaderCircle } from 'lucide-react';

const CYCLE = ['saved', 'saving', 'offline'];

/**
 * KokonutSaveStatus — subtle cloud persistence pill cycling through Saved/Saving/Offline.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutSaveStatus() {
  const [idx, setIdx] = useState(0);
  const state = CYCLE[idx];

  return (
    <button
      type="button"
      onClick={() => setIdx((i) => (i + 1) % CYCLE.length)}
      className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-[13px] font-semibold text-[var(--text-primary)] shadow-xs hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
    >
      {state === 'saving' ? (
        <LoaderCircle className="h-4 w-4 animate-spin text-[var(--component-accent)]" aria-hidden="true" />
      ) : state === 'saved' ? (
        <Check className="h-4 w-4 text-[var(--component-accent)]" aria-hidden="true" />
      ) : (
        <Cloud className="h-4 w-4 text-[var(--text-subtle)]" aria-hidden="true" />
      )}
      <span className="capitalize">{state === 'saved' ? 'All changes saved' : state === 'saving' ? 'Saving...' : 'Local mode'}</span>
    </button>
  );
}

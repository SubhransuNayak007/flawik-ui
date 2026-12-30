import React, { useState } from 'react';
import { RotateCcw, Bookmark } from 'lucide-react';

const CHECKPOINTS = [
  { id: 'c3', label: 'Added Kibo UI batch', time: 'Just now' },
  { id: 'c2', label: 'Expanded 48 animated icons', time: '14m ago' },
  { id: 'c1', label: 'Added 409 site styles', time: '1h ago' },
];

/**
 * KokonutAiCheckpoint — version checkpoint list letting users jump back cleanly.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiCheckpoint() {
  const [active, setActive] = useState('c3');
  return (
    <div className="w-full max-w-[330px] divide-y divide-[var(--border)] rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
      {CHECKPOINTS.map((c) => {
        const isCurrent = c.id === active;
        return (
          <div key={c.id} className="flex items-center justify-between gap-2 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <Bookmark className={`h-3.5 w-3.5 ${isCurrent ? 'text-[var(--component-accent)]' : 'text-[var(--text-subtle)]'}`} aria-hidden="true" />
              <div>
                <p className="text-[13px] font-semibold text-[var(--text-primary)]">{c.label}</p>
                <p className="text-[11px] text-[var(--text-secondary)]">{c.time}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setActive(c.id)}
              className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-semibold ${
                isCurrent ? 'bg-[var(--component-accent)]/12 text-[var(--component-accent)]' : 'bg-[var(--sunken)] text-[var(--text-primary)]'
              }`}
            >
              {isCurrent ? 'Active' : <><RotateCcw className="h-3 w-3" aria-hidden="true" /> Restore</>}
            </button>
          </div>
        );
      })}
    </div>
  );
}

import React, { useState } from 'react';
import { FolderOpen } from 'lucide-react';

/**
 * CossEmpty — empty-state layout with stacked icon frame, title, description, and action slot.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossEmpty() {
  const [added, setAdded] = useState(false);

  return (
    <div
      data-slot="empty"
      className="flex w-full max-w-[340px] flex-col items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-6 py-10 text-center"
    >
      <div data-slot="empty-media" className="relative mb-5 flex items-center justify-center">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute size-10 -translate-x-2 -rotate-10 scale-90 rounded-lg border border-[var(--border)] bg-[var(--elevated)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute size-10 translate-x-2 rotate-10 scale-90 rounded-lg border border-[var(--border)] bg-[var(--elevated)]"
        />
        <span className="relative inline-flex size-10 items-center justify-center rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text-primary)] shadow-sm">
          <FolderOpen className="size-4.5" aria-hidden="true" />
        </span>
      </div>

      <div data-slot="empty-header" className="flex max-w-xs flex-col items-center gap-1">
        <h3 data-slot="empty-title" className="text-[16px] font-semibold text-[var(--text-primary)]">
          {added ? 'First note added' : 'No cat notes yet'}
        </h3>
        <p data-slot="empty-description" className="text-[13px] leading-relaxed text-[var(--text-secondary)]">
          {added
            ? 'Clover’s window-watch entry is now pinned to this shelf.'
            : 'Keep track of naps, favorite boxes, and library visitors in one calm list.'}
        </p>
      </div>

      <div data-slot="empty-content" className="mt-5">
        <button
          type="button"
          onClick={() => setAdded((v) => !v)}
          className="cursor-pointer rounded-lg border border-[var(--component-accent-fill,#0071EB)] bg-[var(--component-accent-fill,#0071EB)] px-3.5 py-1.5 text-[13px] font-semibold text-white outline-none hover:opacity-92 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        >
          {added ? 'Reset shelf' : 'Add first note'}
        </button>
      </div>
    </div>
  );
}

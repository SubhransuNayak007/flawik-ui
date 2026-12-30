import React, { useState } from 'react';
import { Folder, FileText, ChevronRight } from 'lucide-react';

/**
 * FumaFiles — compact documentation directory tree explorer.
 * Adapted from fuma-nama/fumadocs (MIT).
 */
export default function FumaFiles() {
  const [open, setOpen] = useState(true);
  return (
    <div className="w-full max-w-[260px] rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 font-mono text-[12px]">
      <button type="button" onClick={() => setOpen((v) => !v)} className="flex w-full items-center gap-1.5 rounded-lg px-2 py-1.5 text-[var(--text-primary)] hover:bg-[var(--sunken)]">
        <ChevronRight className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-90' : ''}`} aria-hidden="true" />
        <Folder className="h-3.5 w-3.5 text-[var(--component-accent)]" aria-hidden="true" />
        <span>components/</span>
      </button>
      {open && (
        <div className="ml-5 mt-0.5 space-y-0.5 border-l border-[var(--border)] pl-2.5 text-[var(--text-secondary)]">
          <div className="flex items-center gap-1.5 py-1"><FileText className="h-3.5 w-3.5" aria-hidden="true" />Button.jsx</div>
          <div className="flex items-center gap-1.5 py-1 text-[var(--text-primary)]"><FileText className="h-3.5 w-3.5 text-[var(--component-accent)]" aria-hidden="true" />Card.jsx</div>
        </div>
      )}
    </div>
  );
}

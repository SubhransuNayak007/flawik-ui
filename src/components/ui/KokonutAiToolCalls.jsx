import React, { useState } from 'react';
import { Terminal, Check, ChevronDown } from 'lucide-react';

/**
 * KokonutAiToolCalls — expandable tool execution row showing arguments and status.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiToolCalls() {
  const [open, setOpen] = useState(true);
  return (
    <div className="w-full max-w-[340px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-3.5 py-2.5 text-left focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
      >
        <span className="inline-flex items-center gap-2 text-[12px] font-semibold text-[var(--text-primary)]">
          <Terminal className="h-3.5 w-3.5 text-[var(--component-accent)]" aria-hidden="true" />
          check_monochrome
        </span>
        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--component-accent)]">
          <Check className="h-3.5 w-3.5" aria-hidden="true" /> 0 issues
          <ChevronDown className={`h-3.5 w-3.5 text-[var(--text-secondary)] transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
        </span>
      </button>
      {open && (
        <pre className="border-t border-[var(--border)] bg-[var(--sunken)] p-3 font-mono text-[11px] text-[var(--text-secondary)]">
          {`{ "scanned": 536, "huedValues": 0 }`}
        </pre>
      )}
    </div>
  );
}

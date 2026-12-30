import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * DocsApiEndpoint — clean monochrome REST reference pill expanding sample JSON output.
 * Adapted from fuma-nama/fumadocs (MIT).
 */
export default function DocsApiEndpoint({ method = 'GET', path = '/api/styles/stripe.com' }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="w-full max-w-[360px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-2 px-4 py-3 text-left focus-visible:outline-2 focus-visible:outline-[var(--component-accent)]"
      >
        <span className="flex min-w-0 items-center gap-2">
          <span className="rounded-md bg-[var(--component-accent-fill)] px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
            {method}
          </span>
          <span className="truncate font-mono text-[12px] text-[var(--text-primary)]">{path}</span>
        </span>
        <ChevronDown className={`h-4 w-4 shrink-0 text-[var(--text-secondary)] transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {open && (
        <pre className="border-t border-[var(--border)] bg-[var(--sunken)] p-3.5 font-mono text-[11px] leading-relaxed text-[var(--text-secondary)]">
{`{
  "host": "stripe.com",
  "theme": "light",
  "tokens": 42
}`}
        </pre>
      )}
    </div>
  );
}

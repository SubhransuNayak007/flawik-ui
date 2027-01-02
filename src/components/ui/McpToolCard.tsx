import React, { useState } from 'react';
import { ChevronDown, Wrench } from 'lucide-react';

export default function McpToolCard() {
  const [open, setOpen] = useState(true);

  return (
    <div className="w-full max-w-md overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left outline-none hover:bg-[var(--elevated)] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--component-accent,#007aff)]"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--sunken)] text-[var(--component-accent,#007aff)]">
            <Wrench className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="truncate font-mono text-[13px] font-semibold text-[var(--text-primary)]">
              search_components
            </p>
            <p className="text-[11px] text-[var(--text-subtle)]">MCP server tool</p>
          </div>
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-[var(--text-subtle)] transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div className="border-t border-[var(--border)] bg-[var(--elevated)] p-4 text-[12px]">
          <p className="mb-2 font-semibold text-[var(--text-secondary)]">Payload</p>
          <pre className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3 font-mono text-[11px] leading-5 text-[var(--text-primary)]">
{`{
  "query": "specular button",
  "category": "buttons",
  "limit": 4
}`}
          </pre>
        </div>
      )}
    </div>
  );
}

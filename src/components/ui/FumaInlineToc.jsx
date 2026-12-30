import React, { useState } from 'react';
import { ChevronDown, List } from 'lucide-react';

const HEADINGS = ['Tokens', 'Typography', 'Motion rules', 'Accessibility'];

/**
 * FumaInlineToc — collapsible inline table of contents tracking active heading.
 * Adapted from fuma-nama/fumadocs (MIT).
 */
export default function FumaInlineToc() {
  const [open, setOpen] = useState(true);
  const [active, setActive] = useState(HEADINGS[0]);

  return (
    <div className="w-full max-w-[290px] overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-4 py-2.5 text-[13px] font-semibold text-[var(--text-primary)]"
      >
        <span className="inline-flex items-center gap-2">
          <List className="h-3.5 w-3.5 text-[var(--component-accent)]" aria-hidden="true" />
          On this page
        </span>
        <ChevronDown className={`h-4 w-4 text-[var(--text-secondary)] transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {open && (
        <div className="border-t border-[var(--border)] px-3 py-2">
          {HEADINGS.map((h) => (
            <button
              key={h}
              type="button"
              onClick={() => setActive(h)}
              className={`block w-full rounded-lg border-l-2 px-3 py-1.5 text-left text-[12px] ${
                active === h
                  ? 'border-[var(--component-accent)] font-semibold text-[var(--component-accent)]'
                  : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {h}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

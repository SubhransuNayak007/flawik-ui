import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';

export default function ReleaseNotesCard() {
  const [saved, setSaved] = useState(false);

  return (
    <div className="w-full max-w-md rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-sm">
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-[var(--component-accent,#007aff)]/10 px-2.5 py-1 text-[11px] font-semibold text-[var(--component-accent,#007aff)]">
          Release 5.3
        </span>
        <span className="text-[11px] text-[var(--text-subtle)]">Dec 2026</span>
      </div>

      <h4 className="mt-4 text-[19px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
        Ten high-demand categories shipped
      </h4>
      <p className="mt-2 text-[13px] leading-relaxed text-[var(--text-secondary)]">
        Added forty original components spanning AI agent UI, smart inputs, specular buttons, spatial galleries, and MCP docs blocks.
      </p>

      <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4">
        <span className="text-[12px] font-semibold text-[var(--text-primary)]" style={{ fontVariantNumeric: 'tabular-nums' }}>
          1,041 total entries
        </span>
        <button
          type="button"
          onClick={() => setSaved((v) => !v)}
          className="inline-flex items-center gap-1 rounded-full bg-[var(--accent)] px-3.5 py-1.5 text-[12px] font-semibold text-[var(--accent-contrast)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          <span>{saved ? 'Bookmarked' : 'Read notes'}</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

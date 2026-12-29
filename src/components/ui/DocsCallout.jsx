import React from 'react';
import { Info } from 'lucide-react';

/**
 * DocsCallout — crisp documentation callout block with left accent rule.
 * Adapted from fuma-nama/fumadocs (MIT).
 */
export default function DocsCallout({ title = 'Note', children, className = '' }) {
  return (
    <aside className={`flex w-full max-w-[440px] gap-3 rounded-[20px] border border-[var(--border)] border-l-[3px] border-l-[var(--component-accent,#007aff)] bg-[var(--surface)] p-4 ${className}`}>
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--component-accent,#007aff)]" aria-hidden="true" />
      <div className="min-w-0 text-[13.5px] leading-[1.55]">
        <p className="font-semibold text-[var(--text-primary)]">{title}</p>
        <p className="mt-0.5 text-[var(--text-secondary)]">{children}</p>
      </div>
    </aside>
  );
}

import React from 'react';
import { ArrowUpRight } from 'lucide-react';

/**
 * KiboAnnouncement — crisp pill announcement badge pairing tag and headline.
 * Adapted from shadcnblocks/kibo (MIT).
 */
export default function KiboAnnouncement({ tag = 'New', text = 'Cat nap archive v2 is live', className = '' }) {
  return (
    <div className={`inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] py-1 pl-1 pr-3 text-[12px] shadow-xs transition-colors hover:border-[var(--border-strong)] ${className}`}>
      <span className="rounded-full bg-[var(--component-accent-fill)] px-2 py-0.5 text-[11px] font-semibold text-white">
        {tag}
      </span>
      <span className="font-medium text-[var(--text-primary)]">{text}</span>
      <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-secondary)]" aria-hidden="true" />
    </div>
  );
}

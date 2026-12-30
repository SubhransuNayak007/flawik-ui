import React from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * TwentyFirstHeroPill — minimal release eyebrow pill linking neatly into a new feature.
 * Adapted from serafimcloud/21st (MIT).
 */
export default function TwentyFirstHeroPill() {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] py-1 pl-1.5 pr-3 text-[12px] shadow-xs">
      <span className="rounded-full bg-[var(--component-accent-fill)] px-2 py-0.5 text-[10px] font-semibold text-white">v5.0</span>
      <span className="font-medium text-[var(--text-primary)]">409 site styles added</span>
      <ArrowRight className="h-3.5 w-3.5 text-[var(--text-secondary)]" aria-hidden="true" />
    </div>
  );
}

import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const SUITES = [
  { name: 'Registry sync', detail: '279 written' },
  { name: 'Monochrome audit', detail: '0 hued' },
  { name: 'Production build', detail: 'exit 0' },
];

/**
 * KokonutAiTestResults — compact automated check results summary card.
 * Adapted from kokonut-labs/kokonutui (MIT).
 */
export default function KokonutAiTestResults() {
  return (
    <div className="w-full max-w-[320px] divide-y divide-[var(--border)] rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-sm">
      {SUITES.map((s) => (
        <div key={s.name} className="flex items-center justify-between px-4 py-3 text-[13px]">
          <span className="inline-flex items-center gap-2 font-medium text-[var(--text-primary)]">
            <CheckCircle2 className="h-4 w-4 text-[var(--component-accent)]" aria-hidden="true" />
            {s.name}
          </span>
          <span className="font-mono text-[11px] text-[var(--text-secondary)]">{s.detail}</span>
        </div>
      ))}
    </div>
  );
}

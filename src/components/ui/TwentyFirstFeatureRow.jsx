import React from 'react';
import { ShieldCheck, Zap, Accessibility } from 'lucide-react';

const ROWS = [
  { title: 'Zero bloat', desc: 'Pure JSX + Tailwind v4.', Icon: Zap },
  { title: 'Accessible', desc: 'Instant keyboard focus rings.', Icon: Accessibility },
  { title: 'MIT licensed', desc: 'Own every line of code.', Icon: ShieldCheck },
];

/**
 * TwentyFirstFeatureRow — crisp horizontal feature card triplet with accent icons.
 * Adapted from serafimcloud/21st (MIT).
 */
export default function TwentyFirstFeatureRow() {
  return (
    <div className="grid w-full max-w-[390px] grid-cols-3 gap-2">
      {ROWS.map(({ title, desc, Icon }) => (
        <div key={title} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3">
          <Icon className="h-4 w-4 text-[var(--component-accent)]" aria-hidden="true" />
          <p className="mt-2 text-[12px] font-semibold text-[var(--text-primary)]">{title}</p>
          <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">{desc}</p>
        </div>
      ))}
    </div>
  );
}

import React from 'react';
import { CheckCircle2, Clock, PauseCircle } from 'lucide-react';

const ITEMS = [
  { label: 'Online', Icon: CheckCircle2, accent: true },
  { label: 'Syncing', Icon: Clock, accent: false },
  { label: 'Paused', Icon: PauseCircle, accent: false },
];

/**
 * KiboStatus — icon-first semantic state badges communicating status without hue spam.
 * Adapted from shadcnblocks/kibo (MIT).
 */
export default function KiboStatus() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-2.5">
      {ITEMS.map(({ label, Icon, accent }) => (
        <span
          key={label}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-[12px] font-semibold ${
            accent
              ? 'border-[var(--component-accent)] bg-[var(--component-accent)]/10 text-[var(--component-accent)]'
              : 'border-[var(--border)] bg-[var(--surface)] text-[var(--text-primary)]'
          }`}
        >
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
          {label}
        </span>
      ))}
    </div>
  );
}

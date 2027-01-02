import React, { useState } from 'react';

const TABS = [
  { id: 'preview', label: 'Preview', detail: 'Instant branch preview for every cat card update.' },
  { id: 'edge', label: 'Edge', detail: 'Served from nearest shelf node in under 15ms.' },
  { id: 'logs', label: 'Logs', detail: 'Structured monochrome telemetry stream.' },
];

/**
 * CultTabsIllustrationVercel — clean underline tab bar paired with architectural preview card.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultTabsIllustrationVercel({ className = '' }) {
  const [active, setActive] = useState('preview');
  const current = TABS.find((t) => t.id === active) || TABS[0];

  return (
    <div
      className={`w-full max-w-[380px] rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 ${className}`}
    >
      <div role="tablist" aria-label="Deployment views" className="flex gap-4 border-b border-[var(--border)]">
        {TABS.map((t) => {
          const isSelected = t.id === active;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActive(t.id)}
              className={`border-b-2 pb-2 text-[12.5px] font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[var(--component-accent,#007AFF)] ${
                isSelected
                  ? 'border-[var(--component-accent,#007AFF)] text-[var(--text-primary)]'
                  : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      <div role="tabpanel" className="pt-3 text-[12.5px] text-[var(--text-secondary)]">
        {current.detail}
      </div>
    </div>
  );
}

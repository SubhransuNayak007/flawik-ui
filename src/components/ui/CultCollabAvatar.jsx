import React from 'react';

const TEAM = [
  { init: 'M', name: 'Miso' },
  { init: 'N', name: 'Nori' },
  { init: 'O', name: 'Oat' },
];

/**
 * CultCollabAvatar — minimalist active presence avatar pill.
 * Adapted from nolly-studio/cult-ui (MIT).
 */
export default function CultCollabAvatar() {
  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-[var(--border)] bg-[var(--surface)] py-1.5 pl-2 pr-4 shadow-sm">
      <div className="flex -space-x-2">
        {TEAM.map((m, i) => (
          <span
            key={m.name}
            title={m.name}
            className={`flex h-7 w-7 items-center justify-center rounded-full border-2 border-[var(--surface)] text-[11px] font-semibold ${
              i === 0 ? 'bg-[var(--component-accent-fill)] text-white' : 'bg-[var(--sunken)] text-[var(--text-primary)]'
            }`}
          >
            {m.init}
          </span>
        ))}
      </div>
      <span className="text-[12px] font-semibold text-[var(--text-primary)]">3 editing</span>
    </div>
  );
}

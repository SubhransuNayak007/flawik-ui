import React from 'react';

const SHORTCUTS = [
  { label: 'Search', keys: ['Cmd', 'K'] },
  { label: 'Toggle theme', keys: ['D'] },
  { label: 'Copy code', keys: ['Cmd', 'C'] },
];

/**
 * KbdShortcutBar — crisp monochrome keyboard legend bar with sculpted keycaps.
 * Adapted from cosscom/ui (MIT).
 */
export default function KbdShortcutBar() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-5 py-3.5 shadow-sm">
      {SHORTCUTS.map((sc) => (
        <div key={sc.label} className="flex items-center gap-2 text-[12px]">
          <span className="text-[var(--text-secondary)]">{sc.label}</span>
          <span className="flex items-center gap-1">
            {sc.keys.map((k) => (
              <kbd
                key={k}
                className="rounded-md border border-[var(--border-strong)] bg-[var(--sunken)] px-1.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--text-primary)] shadow-[0_1px_0_var(--border-strong)]"
              >
                {k}
              </kbd>
            ))}
          </span>
        </div>
      ))}
    </div>
  );
}

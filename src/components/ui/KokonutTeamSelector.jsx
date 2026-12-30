import React, { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

const TEAMS = [
  { id: 'cat', name: 'East Sill Lab', role: 'Owner', mono: 'ES' },
  { id: 'lib', name: 'Flawik Catalog', role: 'Editor', mono: 'FC' },
  { id: 'box', name: 'Paper Box Studio', role: 'Viewer', mono: 'PB' },
];

const FOCUS =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--component-accent)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--surface)]';

/**
 * KokonutTeamSelector — interactive workspace dropdown switcher displaying
 * monogram badges, roles, and instant selection check state.
 * Inspired by kokonut-labs/kokonutui (MIT).
 */
export default function KokonutTeamSelector({ className = '' }) {
  const [open, setOpen] = useState(true);
  const [selected, setSelected] = useState(TEAMS[1]);

  return (
    <div className={`w-full max-w-[300px] ${className}`}>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`flex w-full items-center justify-between rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2.5 shadow-md ${FOCUS}`}
      >
        <div className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--component-accent-fill)] font-mono text-[11px] font-semibold text-white">
            {selected.mono}
          </span>
          <div className="text-left">
            <p className="text-[13px] font-semibold text-[var(--text-primary)]">{selected.name}</p>
            <p className="text-[11px] text-[var(--text-secondary)]">{selected.role}</p>
          </div>
        </div>
        <ChevronDown className={`h-4 w-4 text-[var(--text-subtle)] transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="mt-2 space-y-1 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-1.5 shadow-xl">
          {TEAMS.map((t) => {
            const act = selected.id === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => { setSelected(t); setOpen(false); }}
                className={`flex w-full items-center justify-between rounded-xl px-2.5 py-2 text-left transition-colors ${
                  act ? 'bg-[var(--component-accent)]/10 text-[var(--component-accent)]' : 'hover:bg-[var(--sunken)] text-[var(--text-primary)]'
                } ${FOCUS}`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--sunken)] font-mono text-[10px] font-semibold text-[var(--text-primary)]">
                    {t.mono}
                  </span>
                  <div>
                    <p className="text-[12px] font-semibold">{t.name}</p>
                    <p className="text-[10px] text-[var(--text-subtle)]">{t.role}</p>
                  </div>
                </div>
                {act && <Check className="h-3.5 w-3.5" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

import React, { useState } from 'react';
import { Home, Layers, Sparkles, Settings } from 'lucide-react';

const NAV = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'ui', label: 'Elements', Icon: Layers },
  { id: 'styles', label: 'Styles', Icon: Sparkles },
  { id: 'prefs', label: 'Settings', Icon: Settings },
];

/**
 * CossSidebar — compact vertical rail navigation with crisp active icon tint.
 * Adapted from cosscom/ui (MIT).
 */
export default function CossSidebar() {
  const [active, setActive] = useState('ui');
  return (
    <aside className="w-[190px] space-y-1 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2.5 shadow-sm">
      {NAV.map(({ id, label, Icon }) => {
        const on = active === id;
        return (
          <button key={id} type="button" onClick={() => setActive(id)} className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-[13px] ${on ? 'bg-[var(--component-accent)]/12 font-semibold text-[var(--component-accent)]' : 'text-[var(--text-secondary)] hover:bg-[var(--sunken)] hover:text-[var(--text-primary)]'}`}>
            <Icon className="h-4 w-4" aria-hidden="true" />
            {label}
          </button>
        );
      })}
    </aside>
  );
}

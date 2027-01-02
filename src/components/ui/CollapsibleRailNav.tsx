import React, { useState } from 'react';
import { BookOpen, Cat, Home, PanelLeft, Search, Settings } from 'lucide-react';

const NAV = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'cats', label: 'Cats', icon: Cat },
  { id: 'docs', label: 'Docs', icon: BookOpen },
  { id: 'search', label: 'Search', icon: Search },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function CollapsibleRailNav() {
  const [collapsed, setCollapsed] = useState(false);
  const [active, setActive] = useState('cats');

  return (
    <div className="flex h-60 w-full max-w-md overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
      <aside
        className={`flex flex-col border-r border-[var(--border)] bg-[var(--elevated)] p-2.5 transition-[flex-basis] duration-200 ${
          collapsed ? 'basis-[56px]' : 'basis-[176px]'
        }`}
      >
        <button
          type="button"
          aria-expanded={!collapsed}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          onClick={() => setCollapsed((v) => !v)}
          className="mb-3 flex h-9 items-center gap-2.5 rounded-xl px-2 text-[13px] font-semibold text-[var(--text-primary)] outline-none hover:bg-[var(--sunken)] focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)]"
        >
          <PanelLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          {!collapsed && <span className="truncate">Flawik</span>}
        </button>

        <div className="flex flex-col gap-1">
          {NAV.map(({ id, label, icon: Icon }) => {
            const isActive = active === id;
            return (
              <button
                key={id}
                type="button"
                title={collapsed ? label : undefined}
                onClick={() => setActive(id)}
                className={`flex h-9 items-center gap-2.5 rounded-xl px-2 text-[13px] font-semibold outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[var(--component-accent,#007aff)] ${
                  isActive
                    ? 'bg-[var(--surface)] text-[var(--component-accent,#007aff)] shadow-sm'
                    : 'text-[var(--text-secondary)] hover:bg-[var(--sunken)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                {!collapsed && <span className="truncate">{label}</span>}
              </button>
            );
          })}
        </div>
      </aside>

      <div className="flex flex-1 flex-col justify-center p-5 min-w-0">
        <p className="text-[11px] font-semibold text-[var(--text-subtle)]">Active view</p>
        <p className="mt-1 text-[22px] font-semibold capitalize tracking-[-0.02em] text-[var(--text-primary)]">
          {active}
        </p>
      </div>
    </div>
  );
}

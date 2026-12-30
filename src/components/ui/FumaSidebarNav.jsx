import React, { useState } from 'react';

const NAV = ['Introduction', 'Components', 'Icons', 'Styles'];

/**
 * FumaSidebarNav — clean vertical documentation sidebar with blue active pill.
 * Adapted from fuma-nama/fumadocs (MIT).
 */
export default function FumaSidebarNav() {
  const [active, setActive] = useState('Components');
  return (
    <nav aria-label="Docs sidebar" className="w-[210px] space-y-1 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2.5 shadow-sm">
      {NAV.map((label) => (
        <button
          key={label}
          type="button"
          onClick={() => setActive(label)}
          className={`block w-full rounded-lg px-3 py-1.5 text-left text-[13px] transition-colors ${
            active === label
              ? 'bg-[var(--component-accent)]/12 font-semibold text-[var(--component-accent)]'
              : 'text-[var(--text-secondary)] hover:bg-[var(--sunken)] hover:text-[var(--text-primary)]'
          }`}
        >
          {label}
        </button>
      ))}
    </nav>
  );
}

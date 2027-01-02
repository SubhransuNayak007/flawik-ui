import React from 'react';
import HeroUiFieldset from './HeroUiFieldset';

export default function HeroUiFieldsetShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <HeroUiFieldset className="max-w-sm">
        <HeroUiFieldset.Legend>Cat profile</HeroUiFieldset.Legend>
        <HeroUiFieldset.Group>
          <label className="flex flex-col gap-1 text-xs font-semibold text-[var(--text-primary)]">
            <span>Name</span>
            <input
              type="text"
              defaultValue="Nori"
              className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-2 text-sm font-normal text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
            />
          </label>
          <label className="flex flex-col gap-1 text-xs font-semibold text-[var(--text-primary)]">
            <span>Favorite shelf</span>
            <input
              type="text"
              defaultValue="Sunny window sill"
              className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-2 text-sm font-normal text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
            />
          </label>
        </HeroUiFieldset.Group>
        <HeroUiFieldset.Actions>
          <button
            type="button"
            className="rounded-lg bg-[var(--component-accent-fill,#0071EB)] px-3.5 py-2 text-xs font-semibold text-[var(--text-inverse)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
          >
            Save profile
          </button>
        </HeroUiFieldset.Actions>
      </HeroUiFieldset>
    </div>
  );
}

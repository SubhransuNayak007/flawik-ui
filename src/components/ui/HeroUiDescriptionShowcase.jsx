import React from 'react';
import HeroUiDescription from './HeroUiDescription';

export default function HeroUiDescriptionShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <div className="flex w-72 flex-col gap-1.5">
        <label htmlFor="cat-name-desc" className="text-sm font-semibold text-[var(--text-primary)]">
          Library card nickname
        </label>
        <input
          id="cat-name-desc"
          type="text"
          defaultValue="Miso the Tabby"
          className="rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--component-accent,#007AFF)]"
        />
        <HeroUiDescription>
          Shown beside your favorite components and saved cat specimens.
        </HeroUiDescription>
      </div>
    </div>
  );
}

import React from 'react';
import { Cat } from 'lucide-react';
import HeroUiEmptyState from './HeroUiEmptyState';

export default function HeroUiEmptyStateShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <HeroUiEmptyState className="w-80 gap-2">
        <Cat className="h-6 w-6 text-[var(--text-subtle)]" aria-hidden="true" />
        <p className="font-semibold text-[var(--text-primary)]">No cats in this shelf</p>
        <p className="text-xs text-[var(--text-secondary)]">
          Try clearing your search filter to see the rest of the library.
        </p>
      </HeroUiEmptyState>
    </div>
  );
}

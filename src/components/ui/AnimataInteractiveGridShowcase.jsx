import React from 'react';
import AnimataInteractiveGrid from './AnimataInteractiveGrid';

export default function AnimataInteractiveGridShowcase() {
  return (
    <div className="flex h-full w-full items-center justify-center p-6">
      <AnimataInteractiveGrid className="min-h-64 w-full max-w-md">
        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)]/90 px-4 py-2 text-center shadow-sm">
          <p className="text-sm font-semibold text-[var(--text-primary)]">Click any square</p>
          <p className="text-xs text-[var(--text-secondary)]">Catnip grid ripple</p>
        </div>
      </AnimataInteractiveGrid>
    </div>
  );
}

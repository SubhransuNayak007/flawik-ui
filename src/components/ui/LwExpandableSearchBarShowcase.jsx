import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { ExpandableSearchBar as Comp } from './LwExpandableSearchBar';

export default function LwExpandableSearchBarShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp value="Flawik2026!" />
      </div>
    </ErrorBoundary>
  );
}

import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import Comp from './LwSplitImageGrid';

export default function LwSplitImageGridShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp  />
      </div>
    </ErrorBoundary>
  );
}

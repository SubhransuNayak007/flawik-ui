import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import Comp from './LwDynamicIsland';

export default function LwDynamicIslandShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp value="Flawik2026!" color="#007aff" />
      </div>
    </ErrorBoundary>
  );
}

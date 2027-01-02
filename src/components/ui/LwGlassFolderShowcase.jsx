import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import Comp from './LwGlassFolder';

export default function LwGlassFolderShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp  />
      </div>
    </ErrorBoundary>
  );
}

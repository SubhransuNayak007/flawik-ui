import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import Comp from './LwFlyingBird3d';

export default function LwFlyingBird3dShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp  />
      </div>
    </ErrorBoundary>
  );
}

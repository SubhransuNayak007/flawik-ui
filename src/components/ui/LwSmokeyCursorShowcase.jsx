import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import Comp from './LwSmokeyCursor';

export default function LwSmokeyCursorShowcase() {
  return (
    <ErrorBoundary>
      <div className="relative h-full min-h-[220px] w-full overflow-hidden rounded-2xl">
        <Comp value={42} />
      </div>
    </ErrorBoundary>
  );
}

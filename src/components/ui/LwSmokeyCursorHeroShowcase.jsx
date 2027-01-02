import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import Comp from './LwSmokeyCursorHero';

export default function LwSmokeyCursorHeroShowcase() {
  return (
    <ErrorBoundary>
      <div className="relative h-full min-h-[220px] w-full overflow-hidden rounded-2xl">
        <Comp value={42} />
      </div>
    </ErrorBoundary>
  );
}

import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import Comp from './LwElectroBackground';

export default function LwElectroBackgroundShowcase() {
  return (
    <ErrorBoundary>
      <div className="relative h-full min-h-[220px] w-full overflow-hidden rounded-2xl">
        <Comp  />
      </div>
    </ErrorBoundary>
  );
}

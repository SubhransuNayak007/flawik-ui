import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { AnimatedBlobBackground as Comp } from './LwAnimatedBlobBackground';

export default function LwAnimatedBlobBackgroundShowcase() {
  return (
    <ErrorBoundary>
      <div className="relative h-full min-h-[220px] w-full overflow-hidden rounded-2xl">
        <Comp  />
      </div>
    </ErrorBoundary>
  );
}

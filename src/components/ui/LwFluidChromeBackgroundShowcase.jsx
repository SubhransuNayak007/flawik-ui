import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import Comp from './LwFluidChromeBackground';

export default function LwFluidChromeBackgroundShowcase() {
  return (
    <ErrorBoundary>
      <div className="relative h-[320px] w-full max-w-[600px] overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-950">
        <Comp />
      </div>
    </ErrorBoundary>
  );
}

import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { FluidActionPanel as Comp } from './LwFluidActionPanel';

export default function LwFluidActionPanelShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp  />
      </div>
    </ErrorBoundary>
  );
}

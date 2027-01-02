import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import Comp from './LwLiquidGlassSliderPanel';

export default function LwLiquidGlassSliderPanelShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp  />
      </div>
    </ErrorBoundary>
  );
}

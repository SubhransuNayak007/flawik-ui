import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import Comp from './Lw3dHolographicDeck';

export default function Lw3dHolographicDeckShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp  />
      </div>
    </ErrorBoundary>
  );
}

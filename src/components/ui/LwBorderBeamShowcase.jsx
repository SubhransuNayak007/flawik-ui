import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { BorderBeam as Comp } from './LwBorderBeam';

export default function LwBorderBeamShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp  />
      </div>
    </ErrorBoundary>
  );
}

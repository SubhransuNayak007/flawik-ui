import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import Comp from './LwCountUp';

export default function LwCountUpShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp value={42} />
      </div>
    </ErrorBoundary>
  );
}

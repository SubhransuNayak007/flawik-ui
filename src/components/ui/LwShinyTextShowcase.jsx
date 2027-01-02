import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import Comp from './LwShinyText';

export default function LwShinyTextShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp  />
      </div>
    </ErrorBoundary>
  );
}

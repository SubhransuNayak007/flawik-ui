import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { TopLoader as Comp } from './LwTopLoader';

export default function LwTopLoaderShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp  />
      </div>
    </ErrorBoundary>
  );
}

import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { Iphone16Pro as Comp } from './LwIphone16Pro';

export default function LwIphone16ProShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp  />
      </div>
    </ErrorBoundary>
  );
}

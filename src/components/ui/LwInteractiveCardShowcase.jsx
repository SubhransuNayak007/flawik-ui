import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { InteractiveCard as Comp } from './LwInteractiveCard';

export default function LwInteractiveCardShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp  />
      </div>
    </ErrorBoundary>
  );
}

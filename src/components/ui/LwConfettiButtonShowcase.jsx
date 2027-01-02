import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { ConfettiButton as Comp } from './LwConfettiButton';

export default function LwConfettiButtonShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp  />
      </div>
    </ErrorBoundary>
  );
}

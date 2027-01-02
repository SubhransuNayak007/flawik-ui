import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { Stepper as Comp } from './LwStepper';

export default function LwStepperShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp value={42} />
      </div>
    </ErrorBoundary>
  );
}

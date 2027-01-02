import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { ShineButton as Comp } from './LwShineButton';

export default function LwShineButtonShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp  />
      </div>
    </ErrorBoundary>
  );
}

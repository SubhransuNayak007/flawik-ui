import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { MagneticButton as Comp } from './LwMagneticButton';

export default function LwMagneticButtonShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp  />
      </div>
    </ErrorBoundary>
  );
}

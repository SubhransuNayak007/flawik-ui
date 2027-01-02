import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import Comp from './LwAddToCartButton';

export default function LwAddToCartButtonShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp  />
      </div>
    </ErrorBoundary>
  );
}

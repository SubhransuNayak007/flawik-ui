import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import Comp from './LwInteractiveGradientCard';

export default function LwInteractiveGradientCardShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp color="#007aff" glowColor="#4da3ff" />
      </div>
    </ErrorBoundary>
  );
}

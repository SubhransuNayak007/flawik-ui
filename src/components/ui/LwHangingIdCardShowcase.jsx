import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import Comp from './LwHangingIdCard';

export default function LwHangingIdCardShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp color="#007aff" />
      </div>
    </ErrorBoundary>
  );
}

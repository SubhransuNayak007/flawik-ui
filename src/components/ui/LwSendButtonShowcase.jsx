import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import Comp from './LwSendButton';

export default function LwSendButtonShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp  />
      </div>
    </ErrorBoundary>
  );
}

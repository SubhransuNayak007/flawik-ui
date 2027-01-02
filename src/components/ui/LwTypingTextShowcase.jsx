import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { TypingText as Comp } from './LwTypingText';

export default function LwTypingTextShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp  />
      </div>
    </ErrorBoundary>
  );
}

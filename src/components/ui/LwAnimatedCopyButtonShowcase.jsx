import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { AnimatedCopyButton as Comp } from './LwAnimatedCopyButton';

export default function LwAnimatedCopyButtonShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp textToCopy="npx flawik add" text="Flawik UI" />
      </div>
    </ErrorBoundary>
  );
}

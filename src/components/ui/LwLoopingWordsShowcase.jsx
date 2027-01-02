import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { LoopingWords as Comp } from './LwLoopingWords';

export default function LwLoopingWordsShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp words={["Flawik", "Monochrome", "Interactive", "Open"]} />
      </div>
    </ErrorBoundary>
  );
}

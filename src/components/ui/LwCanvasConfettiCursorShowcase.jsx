import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { CanvasConfettiCursor as Comp } from './LwCanvasConfettiCursor';

export default function LwCanvasConfettiCursorShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp color="#007aff" />
      </div>
    </ErrorBoundary>
  );
}

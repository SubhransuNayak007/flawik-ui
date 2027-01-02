import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import { GridBackground } from './LwGridDotBackgrounds';

export default function LwGridDotBackgroundsShowcase() {
  return (
    <ErrorBoundary>
      <div className="relative h-full min-h-[220px] w-full overflow-hidden rounded-2xl">
        <GridBackground className="h-full w-full" />
      </div>
    </ErrorBoundary>
  );
}

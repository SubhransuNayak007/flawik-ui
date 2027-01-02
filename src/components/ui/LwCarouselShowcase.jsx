import React from 'react';
import ErrorBoundary from './ErrorBoundary';
import Comp from './LwCarousel';

export default function LwCarouselShowcase() {
  return (
    <ErrorBoundary>
      <div className="flex min-h-[160px] w-full items-center justify-center p-4">
        <Comp title="Miso on the sill" />
      </div>
    </ErrorBoundary>
  );
}
